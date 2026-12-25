import { globalObj } from '../core/global';
import { elContains } from './collections';
import { debug } from './debug';
import { addClass, removeClass } from './dom';
import { isArray, isFunction, isString } from './type-guards';

/**
 * Detect the available language. The language autodetection process prioritizes finding translations
 * for the complete language code. If translations for the complete code are unavailable, the detection
 * mechanism then resorts to searching for the language-only version.
 * Works with 'en', 'en_US' and 'en-US'.
 *
 * @param {string} languageCode - The language code to be detected.
 * @returns {?string} The detected language code, or null if not detected.
 */
export const getAvailableLanguage = (languageCode) => {
    if (!isString(languageCode))
        return null;

    const translations = globalObj._state._allTranslations;
    const hasTranslation = (code) => Object.prototype.hasOwnProperty.call(translations, code);

    if (hasTranslation(languageCode))
        return languageCode;

    /**
     * @type {string}
     */
    let language = languageCode.split(/[-_]/)[0];

    if (hasTranslation(language))
        return language;

    return null;
};

/**
 * Returns the current language code
 * @returns {string}
 */
export const getCurrentLanguageCode = () => {
    return globalObj._state._currentLanguageCode || globalObj._state._userConfig.language.default;
};

/**
 * Set language code
 * @param {string} newLanguageCode
 */
export const setCurrentLanguageCode = (newLanguageCode) => {
    newLanguageCode && (globalObj._state._currentLanguageCode = newLanguageCode);
};

/**
 * Get current client's browser language
 * returns only the first 2 chars: en-US => en
 * @returns {string} language
 */
export const getBrowserLanguageCode = () => navigator.language;

/**
 * Get the user's preferred languages, in order of preference
 * @returns {readonly string[]}
 */
export const getBrowserLanguageCodes = () => navigator.languages && navigator.languages.length
    ? navigator.languages
    : [getBrowserLanguageCode()];

/**
 * Get the lang attribute
 * @returns lang attribute
 */
export const getDocumentLanguageCode = () => document.documentElement.lang;

/**
 * Resolve the language to use.
 * @returns {string} language code
 */
export const resolveCurrentLanguageCode = () =>  {
    const autoDetect = globalObj._state._userConfig.language.autoDetect;

    if (autoDetect) {
        debug('CookieConsent [LANG]: autoDetect strategy: "' + autoDetect + '"');

        const detectionStrategies = {
            browser: getBrowserLanguageCodes(),
            document: [getDocumentLanguageCode()]
        };

        const languageCodes = detectionStrategies[autoDetect];

        if (isArray(languageCodes)) {
            for (const languageCode of languageCodes) {
                const newLanguageCode = getAvailableLanguage(languageCode);

                if (newLanguageCode)
                    return newLanguageCode;
            }
        }
    }

    /**
     * Use current language
     */
    return getCurrentLanguageCode();
};

/**
 * Load translation
 * @param {string | null} [desiredLanguageCode]
 */
export const loadTranslationData = async (desiredLanguageCode) => {
    const state = globalObj._state;

    /**
     * @type {string}
     */
    let currentLanguageCode = getAvailableLanguage(desiredLanguageCode) ?? getCurrentLanguageCode();

    let translationData = state._allTranslations[currentLanguageCode];

    /**
     * Fetch translation if a string or function is provided
     */
    if (isString(translationData)) {
        translationData = await fetchJson(translationData);
    } else if (isFunction(translationData)) {
        translationData = await translationData();
    }

    if (!translationData) {
        throw `Could not load translation for the '${currentLanguageCode}' language`;
    }

    state._currentTranslation = translationData;
    setCurrentLanguageCode(currentLanguageCode);

    debug('CookieConsent [LANG]: set language: "' + currentLanguageCode + '"');

    return true;
};

/**
 * Toggle RTL class on/off based on current language
 */
export const handleRtlLanguage = () => {
    let rtlLanguages = globalObj._state._userConfig.language.rtl;
    let ccMain = globalObj._dom._ccMain;

    if (rtlLanguages && ccMain) {
        if (!isArray(rtlLanguages))
            rtlLanguages = [rtlLanguages];

        elContains(rtlLanguages, globalObj._state._currentLanguageCode)
            ? addClass(ccMain, 'cc--rtl')
            : removeClass(ccMain, 'cc--rtl');
    }
};

/**
 * Used to fetch external language files (.json)
 * @param {string} url
 * @returns {Promise<import('../core/global').Translation | boolean>}
 */
export const fetchJson = async (url) => {
    try {
        const response = await fetch(url);
        return response.ok && await response.json();
    } catch (e) {
        console.error(e);
        return false;
    }
};
