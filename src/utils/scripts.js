import { globalObj } from '../core/global';
import { isGpcOptOutActive } from './categories';
import { elContains } from './collections';
import {
    createNode,
    getAttribute,
    querySelectorAll,
    removeAttribute,
    setAttribute
} from './dom';
import { isFunction } from './type-guards';
import { SCRIPT_TAG_SELECTOR, OPT_OUT_MODE } from './constants';

/**
 * @param {string} type
 */
const validMimeType = type => ['text/javascript', 'module'].includes(type);

/**
 * This function handles the loading/activation logic of the already
 * existing scripts based on the current accepted cookie categories
 */
export const manageExistingScripts = () => {
    const {
        _acceptedCategories,
        _acceptedServices,
        _lastChangedServices,
        _allCategoryNames,
        _allDefinedServices,
        _allScriptTags,
        _lastChangedCategoryNames,
    } = globalObj._state;

    /**
     * Automatically Enable/Disable internal services
     */
    for (const categoryName of _allCategoryNames) {
        const changedServices = _lastChangedServices[categoryName];

        // Nothing changed (e.g. readOnly services on the first consent):
        // check the accepted services that are not enabled yet
        const lastChangedServices = changedServices && changedServices.length > 0
            ? changedServices
            : _acceptedServices[categoryName] || [];

        for (const serviceName of lastChangedServices) {
            const service = _allDefinedServices[categoryName][serviceName];

            if (!service)
                continue;

            const { onAccept, onReject } = service;

            if (
                !service._enabled
                && elContains(_acceptedServices[categoryName], serviceName)
            ) {
                service._enabled = true;
                isFunction(onAccept) && onAccept();
            }

            else if (
                service._enabled
                && !elContains(_acceptedServices[categoryName], serviceName)
            ) {
                service._enabled = false;
                isFunction(onReject) && onReject();
            }
        }
    }

    if (!globalObj._config.manageScriptTags)
        return;

    const scripts = _allScriptTags;

    /**
     * Load scripts (sequentially), using a recursive function
     * which loops through the scripts array
     * @param {import('../core/global').ScriptInfo[]} scripts scripts to load
     * @param {number} index current script to load
     */
    const loadScriptsHelper = (scripts, index) => {
        if (index >= scripts.length)
            return;

        const currScriptInfo = _allScriptTags[index];

        /**
         * Skip script if it was already executed
         */
        if (currScriptInfo._executed)
            return loadScriptsHelper(scripts, index+1);

        const currScript = currScriptInfo._script;
        const currScriptCategory = currScriptInfo._categoryName;
        const currScriptService = currScriptInfo._serviceName;
        const categoryAccepted = elContains(_acceptedCategories, currScriptCategory);
        const serviceAccepted = currScriptService
            ? elContains(_acceptedServices[currScriptCategory], currScriptService)
            : false;

        const categoryWasJustEnabled = () => !currScriptService
            && !currScriptInfo._runOnDisable
            && categoryAccepted;

        const serviceWasJustEnabled = () => currScriptService
            && !currScriptInfo._runOnDisable
            && serviceAccepted;

        const categoryWasJustDisabled = () => !currScriptService
            && currScriptInfo._runOnDisable
            && !categoryAccepted
            && elContains(_lastChangedCategoryNames, currScriptCategory);

        const serviceWasJustDisabled = () => currScriptService
            && currScriptInfo._runOnDisable
            && !serviceAccepted
            && elContains(_lastChangedServices[currScriptCategory] || [], currScriptService);

        const shouldRunScript =
            categoryWasJustEnabled()
            || categoryWasJustDisabled()
            || serviceWasJustEnabled()
            || serviceWasJustDisabled();

        if (shouldRunScript) {
            currScriptInfo._executed = true;
            const dataType = getAttribute(currScript, 'type', true);

            removeAttribute(currScript, 'type', !!dataType);
            removeAttribute(currScript, SCRIPT_TAG_SELECTOR);

            // Get current script data-src (if there is one)
            let src = getAttribute(currScript, 'src', true);

            // Some scripts (like ga) might throw warning if data-src is present
            src && removeAttribute(currScript, 'src', true);

            /**
             * Fresh script
             * @type {HTMLScriptElement}
             */
            const freshScript = createNode('script');

            freshScript.textContent = currScript.innerHTML;

            // Copy attributes over to the new "revived" script; string properties are
            // preferred since some values (e.g. `nonce`) are hidden from attributes.
            // Other properties, such as `onload` (a function) or `style` (an object),
            // would not read back as the attribute they come from
            for (const {nodeName} of currScript.attributes) {
                const property = currScript[nodeName];
                setAttribute(
                    freshScript,
                    nodeName,
                    typeof property === 'string' && property || getAttribute(currScript, nodeName)
                );
            }

            /**
             * Set custom type
             */
            dataType && (freshScript.type = dataType);

            // Set src (if data-src found)
            src
                ? (freshScript.src = src)
                : (src = currScript.src);

            const externalScript = !!src && (dataType ? validMimeType(dataType) : true);

            // If script has valid "src" attribute
            // try loading it sequentially
            if (externalScript) {
                // load script sequentially => the next script will not be loaded
                // until the current's script load event triggers. Listeners
                // leave the script's own onload/onerror attributes in place
                const loadNextScript = () => loadScriptsHelper(scripts, ++index);
                freshScript.addEventListener('load', loadNextScript);
                freshScript.addEventListener('error', loadNextScript);
            }

            // Replace current "sleeping" script with the new "revived" one
            currScript.replaceWith(freshScript);

            /**
             * If we managed to get here and src is still set, it means that
             * the script is loading/loaded sequentially so don't go any further
             */
            if (externalScript)
                return;
        }


        // Go to next script right away
        loadScriptsHelper(scripts, ++index);
    };

    loadScriptsHelper(scripts, 0);
};

/**
 * Keep track of categories enabled by default (useful when mode==OPT_OUT_MODE)
 */
export const retrieveEnabledCategoriesAndServices = () => {
    const state = globalObj._state;

    for (const categoryName of state._allCategoryNames) {
        const category = state._allDefinedCategories[categoryName];

        if (category.readOnly || (category.enabled && !isGpcOptOutActive())) {
            state._defaultEnabledCategories.push(categoryName);
            const services = state._allDefinedServices[categoryName] || {};

            for (let serviceName in services) {
                state._enabledServices[categoryName].push(serviceName);
                if (
                    state._userConfig.mode === OPT_OUT_MODE
                    && !elContains(state._acceptedServices[categoryName], serviceName)
                ) {
                    state._acceptedServices[categoryName].push(serviceName);
                }
            }
        }
    }
};

/**
 * Retrieves all script elements with 'data-category' attribute
 * and save the following attributes: category-name and service
 */
export const retrieveScriptElements = () => {
    if (!globalObj._config.manageScriptTags)
        return;

    const state = globalObj._state;

    /**
     * @type {NodeListOf<HTMLScriptElement>}
     */
    const scripts = querySelectorAll(document, 'script[' + SCRIPT_TAG_SELECTOR +']');

    for (const scriptTag of scripts) {
        let scriptCategoryName = getAttribute(scriptTag, SCRIPT_TAG_SELECTOR);
        let scriptServiceName = scriptTag.dataset.service || '';
        let runOnDisable = false;

        /**
         * Remove the '!' char if it is present
         */
        if (scriptCategoryName && scriptCategoryName.charAt(0) === '!') {
            scriptCategoryName = scriptCategoryName.slice(1);
            runOnDisable = true;
        }

        if (scriptServiceName.charAt(0) === '!') {
            scriptServiceName = scriptServiceName.slice(1);
            runOnDisable = true;
        }

        if (elContains(state._allCategoryNames, scriptCategoryName)) {
            state._allScriptTags.push({
                _script: scriptTag,
                _executed: false,
                _runOnDisable: runOnDisable,
                _categoryName: scriptCategoryName,
                _serviceName: scriptServiceName
            });

            if (scriptServiceName) {
                const categoryServices = state._allDefinedServices[scriptCategoryName];
                if (!categoryServices[scriptServiceName]) {
                    categoryServices[scriptServiceName] = {
                        _enabled: false
                    };
                }
            }
        }
    }
};
