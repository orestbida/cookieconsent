import * as CookieConsent from "../src/index"
import { setCookie } from "./config/mocks-utils";
import { eraseCookiesHelper, getSingleCookie } from "../src/utils/cookies";

/**
 * @type {import("../src/core/global").Api}
 */
let api;

const serviceCookies = ['service1Cookie1', 'service1Cookie2', 'service2Cookie'];

/**
 * Consent of a returning visitor, saved before the last revision
 */
const outdatedConsent = {
    categories: ['necessary', 'analytics'],
    revision: 0,
    data: null,
    consentTimestamp: '2024-01-01T00:00:00.000Z',
    consentId: 'c1a6b7b5-1f66-4f7b-9d3d-7c5a9d7a1b2c',
    services: {
        necessary: ['service1'],
        analytics: ['service1', 'service2'],
        ads: []
    },
    lastConsentTimestamp: '2024-01-01T00:00:00.000Z'
};

describe('Cookies of the services rejected on the first consent', () => {
    let testConfig;

    beforeAll(() => {
        api = CookieConsent;
    });

    beforeEach(async () => {
        await jest.isolateModulesAsync(async () => {
            const mod = await import('./config/full-config');
            testConfig = mod.default;
        });
    });

    afterEach(() => {
        api.reset(true);
        eraseCookiesHelper(serviceCookies);
    });

    it('Should be erased when the saved consent has expired', async () => {
        serviceCookies.forEach(name => setCookie(name, 1));
        await api.run(testConfig);

        expect(api.validConsent()).toBe(false);
        api.acceptCategory([]);

        serviceCookies.forEach(name => expect(getSingleCookie(name)).toBeFalsy());
    });

    it('Should be erased when the saved consent has an old revision', async () => {
        serviceCookies.forEach(name => setCookie(name, 1));
        setCookie('cc_cookie', encodeURIComponent(JSON.stringify(outdatedConsent)));
        testConfig.revision = 1;
        await api.run(testConfig);

        expect(api.validConsent()).toBe(false);
        api.acceptCategory([]);

        serviceCookies.forEach(name => expect(getSingleCookie(name)).toBeFalsy());
    });

    it('Should be kept for the services that are accepted', async () => {
        serviceCookies.forEach(name => setCookie(name, 1));
        // onAccept would set the cookies again
        testConfig.categories.analytics.services.service1.onAccept = undefined;
        await api.run(testConfig);

        api.acceptService('service1', 'analytics');

        expect(getSingleCookie('service1Cookie1')).toBeTruthy();
        expect(getSingleCookie('service1Cookie2')).toBeTruthy();
        expect(getSingleCookie('service2Cookie')).toBeFalsy();
    });
});
