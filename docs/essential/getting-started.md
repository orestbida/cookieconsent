# Getting Started

This page adds CookieConsent to a plain HTML website, using the CDN. It takes about five minutes.

Using React, Vue, Next.js, Angular or another framework? Follow the [Installation](/essential/installation) guide instead.

## 1. Add the stylesheet and your config file

Load the stylesheet in the `<head>`, and a new `cookieconsent-config.js` file at the end of the `<body>`:

```html{4,8}
<html>
    <head>
        <!-- head content -->
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orestbida/cookieconsent@3.3.1/dist/cookieconsent.css">
    </head>
    <body>
        <!-- body content -->
        <script type="module" src="cookieconsent-config.js"></script>
    </body>
</html>
```

## 2. Configure the plugin

Create `cookieconsent-config.js` next to your page. Every config needs [`categories`](/reference/configuration-reference.html#categories) and [`language`](/reference/configuration-reference.html#language):

```javascript
import * as CookieConsent from 'https://cdn.jsdelivr.net/gh/orestbida/cookieconsent@3.3.1/dist/cookieconsent.esm.js';

CookieConsent.run({
    categories: {
        necessary: {
            enabled: true,  // this category is enabled by default
            readOnly: true  // this category cannot be disabled
        },
        analytics: {}
    },

    language: {
        default: 'en',
        translations: {
            en: {
                consentModal: {
                    title: 'We use cookies',
                    description: 'We use cookies to make the site work and, with your consent, to understand how you use it.',
                    acceptAllBtn: 'Accept all',
                    acceptNecessaryBtn: 'Reject all',
                    showPreferencesBtn: 'Manage preferences'
                },
                preferencesModal: {
                    title: 'Cookie preferences',
                    acceptAllBtn: 'Accept all',
                    acceptNecessaryBtn: 'Reject all',
                    savePreferencesBtn: 'Save preferences',
                    closeIconLabel: 'Close',
                    sections: [
                        {
                            title: 'Strictly necessary cookies',
                            description: 'These cookies are essential for the website to work and cannot be disabled.',

                            // this field generates a toggle linked to the 'necessary' category
                            linkedCategory: 'necessary'
                        },
                        {
                            title: 'Performance and analytics',
                            description: 'These cookies collect information about how you use our website.',
                            linkedCategory: 'analytics',
                            cookieTable: {
                                caption: 'Analytics cookies',
                                headers: {
                                    name: 'Name',
                                    description: 'Purpose',
                                    duration: 'Duration'
                                },
                                body: [
                                    {
                                        name: 'example_analytics',
                                        description: 'Example analytics cookie',
                                        duration: '1 day'
                                    }
                                ]
                            }
                        },
                        {
                            title: 'More information',
                            description: 'For any questions about our cookie policy, please <a href="#contact-page">contact us</a>.'
                        }
                    ]
                }
            }
        }
    }
});
```

Open the page: the consent modal shows up. Choose **Manage preferences** and expand the analytics section to see the cookie table.

The optional `cookieTable` lists cookies for visitors. Each row in `body` uses keys from `headers`, which define the columns and their labels. Replace the example cookie name, purpose and duration with the actual cookies used by your website. Omit the table if the section does not need one.

The table only displays information: it does not detect, block or delete cookies. `linkedCategory` connects the section's toggle to the analytics category; use the following script-management step to control when analytics scripts run. See [Cookie table configuration](/reference/configuration-reference.html#translation-preferencesmodal-sections) for the full options.

::: tip
The [Configuration reference](/reference/configuration-reference) has every option, and a full example. You can also keep your translations in [separate files](/advanced/language-configuration.html#external-translations).
:::

## 3. Block your scripts until consent

Showing the banner is not enough to be GDPR compliant: scripts that set cookies must not run until the user accepts them.

Change the script's `type` to `text/plain` and add `data-category` with the name of one of your categories:

```html
<!-- Before: always runs -->
<script src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>

<!-- After: runs only when the "analytics" category is accepted -->
<script type="text/plain" data-category="analytics" src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>
```

Inline scripts work the same way. See [Scripts management](/advanced/manage-scripts) for services, scripts that run on reject, and running code from callbacks.

## 4. Let users change their choice

Add a button that opens the preferences modal, for example in your footer:

```html
<button type="button" data-cc="show-preferencesModal">Cookie preferences</button>
```

See [Custom attribute](/advanced/custom-attribute) for the other `data-cc` actions.

## Next steps

- [Configuration reference](/reference/configuration-reference): layouts, cookie settings, callbacks and more.
- [UI customization](/advanced/ui-customization): colors, fonts and dark mode.

Having trouble? Check the [Troubleshooting](/additional/troubleshooting) page, or the [demo examples](https://github.com/orestbida/cookieconsent/tree/master/demo) on GitHub.
