import { runCookieConsent } from '~/cookieconsent-config';

export default defineNuxtPlugin(() => {
    runCookieConsent();
});
