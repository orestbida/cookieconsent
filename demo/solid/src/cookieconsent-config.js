import 'vanilla-cookieconsent/dist/cookieconsent.css';
import { run, acceptedCategory, loadScript } from 'vanilla-cookieconsent';

const loadAnalytics = () => {
    if (acceptedCategory('analytics'))
        loadScript('/analytics.js');
};

export const runCookieConsent = () => {
    return run({
        onConsent: loadAnalytics,
        onChange: loadAnalytics,

        categories: {
            necessary: {
                enabled: true,
                readOnly: true
            },
            analytics: {
                autoClear: {
                    cookies: [
                        { name: /^_ga/ },
                        { name: '_gid' }
                    ]
                }
            },
            marketing: {}
        },

        language: {
            default: 'en',
            translations: {
                en: {
                    consentModal: {
                        title: 'Your privacy choices',
                        description: 'We use cookies and similar technologies to keep this site secure and working. With your consent, we also use them to measure traffic and to personalise ads. You can change your choice at any time from "Cookie preferences" at the bottom of the page.',
                        acceptAllBtn: 'Accept all',
                        acceptNecessaryBtn: 'Reject all',
                        showPreferencesBtn: 'Manage preferences',
                        footer: '<a href="#privacy-policy">Privacy policy</a>\n<a href="#imprint">Imprint</a>'
                    },
                    preferencesModal: {
                        title: 'Cookie preferences',
                        acceptAllBtn: 'Accept all',
                        acceptNecessaryBtn: 'Reject all',
                        savePreferencesBtn: 'Save preferences',
                        closeIconLabel: 'Close',
                        sections: [
                            {
                                title: 'How we use cookies',
                                description: 'Cookies are small text files stored on your device. Choose which categories you allow below. Necessary cookies are always on, because the site cannot work without them.'
                            },
                            {
                                title: 'Strictly necessary',
                                description: 'Needed for basic functions such as security, load balancing and remembering your cookie choice. They do not track you.',
                                linkedCategory: 'necessary',
                                cookieTable: {
                                    headers: {
                                        name: 'Cookie',
                                        duration: 'Duration',
                                        description: 'Purpose'
                                    },
                                    body: [
                                        {
                                            name: 'cc_cookie',
                                            duration: '6 months',
                                            description: 'Stores your cookie preferences.'
                                        }
                                    ]
                                }
                            },
                            {
                                title: 'Analytics',
                                description: 'Help us understand how visitors use the site, for example which pages are visited most, so we can improve it. The data is aggregated.',
                                linkedCategory: 'analytics',
                                cookieTable: {
                                    headers: {
                                        name: 'Cookie',
                                        duration: 'Duration',
                                        description: 'Purpose'
                                    },
                                    body: [
                                        {
                                            name: '_ga',
                                            duration: '2 years',
                                            description: 'Distinguishes unique visitors.'
                                        },
                                        {
                                            name: '_gid',
                                            duration: '24 hours',
                                            description: 'Distinguishes visitors over one day.'
                                        }
                                    ]
                                }
                            },
                            {
                                title: 'Marketing',
                                description: 'Used to show you relevant ads on other sites and to measure how well our campaigns perform.',
                                linkedCategory: 'marketing'
                            },
                            {
                                title: 'More information',
                                description: 'For questions about our use of cookies and your choices, read our <a href="#privacy-policy">privacy policy</a> or <a href="#contact">contact us</a>.'
                            }
                        ]
                    }
                }
            }
        }
    });
};
