import * as CookieConsent from "../src/index"
import { setCookie } from "./config/mocks-utils";

/**
 * @type {import("../src/core/global").Api}
 */
let api;

const scripts = `
    <script type="text/plain" data-category="analytics">window.__categoryEnabled = true</script>
    <script type="text/plain" data-category="!analytics">window.__categoryDisabled = true</script>
    <script type="text/plain" data-category="!necessary">window.__readOnlyDisabled = true</script>
`;

/**
 * Build the content of the plugin's cookie, as saved by a previous page load
 * @param {string[]} categories
 */
const savedConsent = (categories) => ({
    categories,
    revision: 0,
    data: null,
    consentTimestamp: '2024-01-01T00:00:00.000Z',
    consentId: 'c1a6b7b5-1f66-4f7b-9d3d-7c5a9d7a1b2c',
    services: {
        necessary: ['service1'],
        analytics: categories.includes('analytics') ? ['service1', 'service2'] : [],
        ads: []
    },
    lastConsentTimestamp: '2024-01-01T00:00:00.000Z'
});

describe('Scripts of negated categories', () => {
    let testConfig;

    beforeAll(() => {
        api = CookieConsent;
    });

    beforeEach(async () => {
        await jest.isolateModulesAsync(async () => {
            const mod = await import('./config/full-config');
            testConfig = mod.default;
        });

        document.body.innerHTML = scripts;

        window.__categoryEnabled = false;
        window.__categoryDisabled = false;
        window.__readOnlyDisabled = false;
    });

    afterEach(() => {
        api.reset(true);
    });

    it('Should run negated category scripts on the first load, when no consent was given', async () => {
        await api.run(testConfig);

        expect(api.validConsent()).toBe(false);
        expect(window.__categoryEnabled).toBe(false);
        expect(window.__categoryDisabled).toBe(true);
    });

    it('Should run negated category scripts on load, when the category was rejected', async () => {
        setCookie('cc_cookie', encodeURIComponent(JSON.stringify(savedConsent(['necessary']))));
        await api.run(testConfig);

        expect(api.validConsent()).toBe(true);
        expect(window.__categoryEnabled).toBe(false);
        expect(window.__categoryDisabled).toBe(true);
    });

    it('Should not run negated category scripts when the category is accepted', async () => {
        setCookie('cc_cookie', encodeURIComponent(JSON.stringify(savedConsent(['necessary', 'analytics']))));
        await api.run(testConfig);

        expect(api.validConsent()).toBe(true);
        expect(window.__categoryEnabled).toBe(true);
        expect(window.__categoryDisabled).toBe(false);
    });

    it('Should not run negated scripts of readOnly categories', async () => {
        await api.run(testConfig);

        expect(window.__readOnlyDisabled).toBe(false);
    });
});
