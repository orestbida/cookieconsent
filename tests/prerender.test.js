import * as api from '../src/index';
import basicConfig from './config/basic-config';
import { htmlHasClass } from './config/mocks-utils';

/**
 * @param {boolean} value
 */
const setPrerendering = (value) => Object.defineProperty(document, 'prerendering', {
    value,
    configurable: true
});

/**
 * Show the prerendered page to the visitor
 */
const activatePage = () => {
    setPrerendering(false);
    document.dispatchEvent(new Event('prerenderingchange'));
};

/**
 * Make a choice as if it was made on another page
 * @param {string|string[]} categories
 */
const chooseOnAnotherPage = async (categories) => {
    await api.run(getConfig());
    api.acceptCategory(categories);
    const cookie = document.cookie;
    api.reset(true);

    return () => document.cookie = cookie + '; path=/';
};

const onConsent = jest.fn();

const getConfig = () => ({
    ...basicConfig,
    mode: 'opt-in',
    categories: {
        necessary: { readOnly: true },
        analytics: {}
    }
});

describe('Prerendered page', () => {

    afterEach(() => {
        setPrerendering(false);
        api.reset(true);
        jest.clearAllMocks();
    });

    it('Should not run until the page is shown', async () => {
        setPrerendering(true);
        const running = api.run({ ...getConfig(), onConsent });

        await new Promise(resolve => setTimeout(resolve));
        expect(document.querySelector('#cc-main')).toBeNull();

        activatePage();
        await running;
        expect(htmlHasClass('show--consent')).toBe(true);
        expect(onConsent).not.toHaveBeenCalled();
    });

    it('Should use the config of the last run() if reset() is called before the page is shown', async () => {
        setPrerendering(true);
        const firstRun = api.run({ ...getConfig(), onConsent });
        api.reset();
        const secondRun = api.run({ ...getConfig(), autoShow: false });

        activatePage();
        await Promise.all([firstRun, secondRun]);
        expect(api.getConfig('onConsent')).toBeUndefined();
        expect(htmlHasClass('show--consent')).toBe(false);
        expect(document.querySelectorAll('#cc-main .cm').length).toBe(1);
    });

    it('Should keep the API usable before the page is shown', async () => {
        const saveChoice = await chooseOnAnotherPage('all');
        saveChoice();
        setPrerendering(true);
        const running = api.run(getConfig());
        expect(api.acceptedCategory('analytics')).toBe(true);

        api.acceptCategory([]);
        activatePage();
        await running;
        expect(api.acceptedCategory('analytics')).toBe(false);
        expect(api.getCookie('categories')).toEqual(['necessary']);
    });

    it('Should use the consent given on another page', async () => {
        const saveChoice = await chooseOnAnotherPage('all');
        setPrerendering(true);
        const running = api.run({ ...getConfig(), onConsent });

        saveChoice();
        activatePage();
        await running;

        expect(htmlHasClass('show--consent')).toBe(false);
        expect(api.acceptedCategory('analytics')).toBe(true);
        expect(onConsent).toHaveBeenCalledTimes(1);
    });

    it('Should not enable a category rejected on another page', async () => {
        const saveRejection = await chooseOnAnotherPage([]);
        const saveConsent = await chooseOnAnotherPage('all');
        saveConsent();
        setPrerendering(true);
        const running = api.run(getConfig());

        saveRejection();
        activatePage();
        await running;

        expect(api.validConsent()).toBe(true);
        expect(api.acceptedCategory('analytics')).toBe(false);
    });

    it('Should fire onConsent and onAccept once', async () => {
        const onAccept = jest.fn();
        const config = () => ({
            ...getConfig(),
            onConsent,
            categories: { necessary: { readOnly: true }, analytics: { services: { ga: { onAccept } } } }
        });

        // The choice is made by the prerendered page
        setPrerendering(true);
        const running = api.run(config());
        api.acceptCategory('all');
        activatePage();
        await running;
        expect(onAccept).toHaveBeenCalledTimes(1);
        expect(onConsent).toHaveBeenCalledTimes(1);
    });

    it('Should keep the language set before the page is shown', async () => {
        const saveChoice = await chooseOnAnotherPage('all');
        const { it: translation } = basicConfig.language.translations;
        setPrerendering(true);
        const running = api.run({
            ...getConfig(),
            language: { default: 'it', translations: { it: translation, en: translation } }
        });
        await api.setLanguage('en');

        saveChoice();
        activatePage();
        await running;
        expect(document.documentElement.classList.contains('show--consent')).toBe(false);
        api.acceptCategory([]);
        expect(api.getCookie('languageCode')).toBe('en');
    });
});
