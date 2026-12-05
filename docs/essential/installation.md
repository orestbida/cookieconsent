# Installation

How to add CookieConsent to an app that uses npm and a bundler, such as React, Vue, Next.js or Angular. For a plain HTML website, follow [Getting Started](/essential/getting-started) instead.

Steps 1, 2, 4 and 5 are the same for every framework. Step 3 shows where each framework runs the code.

## 1. Install the package

::: code-group

```sh [npm]
npm i vanilla-cookieconsent@3.3.0
```

```sh [pnpm]
pnpm add vanilla-cookieconsent@3.3.0
```

```sh [yarn]
yarn add vanilla-cookieconsent@3.3.0
```

:::

## 2. Create the config file

Create `cookieconsent-config.js`. It loads the stylesheet and exports a function that starts the plugin:

```javascript
import 'vanilla-cookieconsent/dist/cookieconsent.css';
import { run } from 'vanilla-cookieconsent';

export const runCookieConsent = () => {
    return run({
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
                                linkedCategory: 'necessary'
                            },
                            {
                                title: 'Performance and analytics',
                                description: 'These cookies collect information about how you use our website.',
                                linkedCategory: 'analytics'
                            }
                        ]
                    }
                }
            }
        }
    });
};
```

In a TypeScript project, name it `cookieconsent-config.ts`: the code is the same, and the package ships its own types. See the [Configuration reference](/reference/configuration-reference) for all the options.

Where to put it:

| Framework | Config file |
| --- | --- |
| React, Vue, Solid, Astro | `src/cookieconsent-config.js` |
| Next.js (App Router) | `app/cookieconsent-config.js` |
| Nuxt 4 | `app/cookieconsent-config.js` |
| SvelteKit | `src/lib/cookieconsent-config.js` |
| Angular | `src/app/cookieconsent-config.ts`, without the CSS import (see [Angular](#angular)) |

## 3. Run it in the browser

The plugin needs the browser, so call `runCookieConsent()` once, after your app has rendered in the browser.

### React

Call it from an effect in your root component, `src/App.jsx`:

```jsx
import { useEffect } from 'react';
import { runCookieConsent } from './cookieconsent-config';

export default function App() {
    useEffect(() => {
        runCookieConsent();
    }, []);

    // ...
}
```

React's `StrictMode` runs effects twice in development. That's fine: the plugin starts only once.

### Next.js

With the App Router, create a client component, `app/CookieConsentBanner.jsx`:

```jsx
'use client';

import { useEffect } from 'react';
import { runCookieConsent } from './cookieconsent-config';

export default function CookieConsentBanner() {
    useEffect(() => {
        runCookieConsent();
    }, []);

    return null;
}
```

Render it in your root layout, `app/layout.jsx`:

```jsx{1,7}
import CookieConsentBanner from './CookieConsentBanner';

// ...
<html lang="en">
    <body>
        {children}
        <CookieConsentBanner />
    </body>
</html>
```

Effects never run on the server, so this works with server rendering. With a `src/` folder, put the files in `src/app/`.

### Vue

Call it when your root component is mounted, in `src/App.vue`:

```vue
<script setup>
import { onMounted } from 'vue';
import { runCookieConsent } from './cookieconsent-config';

onMounted(() => {
    runCookieConsent();
});
</script>
```

In a TypeScript project, use `<script setup lang="ts">`.

### Nuxt

Create a plugin that runs only in the browser (note the `.client` suffix), `app/plugins/cookieconsent.client.js`:

```javascript
import { runCookieConsent } from '~/cookieconsent-config';

export default defineNuxtPlugin(() => {
    runCookieConsent();
});
```

On Nuxt 3, without the `app/` folder, use `plugins/` and put the config file in the project root.

### SvelteKit

Call it from your root layout, `src/routes/+layout.svelte`:

```svelte
<script>
    import { onMount } from 'svelte';
    import { runCookieConsent } from '../lib/cookieconsent-config';

    let { children } = $props();

    onMount(() => {
        runCookieConsent();
    });
</script>

{@render children()}
```

`onMount` runs only in the browser. Without SvelteKit, put the config file in `src/lib/` too, and call `runCookieConsent()` from `onMount` in `src/App.svelte`.

### Solid

Call it once your root component has rendered, in `src/App.jsx`:

```jsx
import { onSettled } from 'solid-js';
import { runCookieConsent } from './cookieconsent-config';

export default function App() {
    onSettled(() => {
        runCookieConsent();
    });

    // ...
}
```

On Solid 1.x, use `onMount` instead of `onSettled`.

### Astro

Add a script to the layout that all your pages use, `src/layouts/Layout.astro`. Astro bundles it and runs it in the browser, once per page load:

```astro
<body>
    <slot />

    <script>
        import { runCookieConsent } from '../cookieconsent-config';
        runCookieConsent();
    </script>
</body>
```

::: warning View transitions
With `<ClientRouter />`, Astro replaces the `<body>` on every page change, which removes the modals. Add an element that Astro keeps, before the script, and set it as the [`root`](/reference/configuration-reference.html#root) in your config:

```astro
<div id="cc-root" transition:persist></div>
```

```javascript
return run({
    root: '#cc-root',
    // ...
});
```

Buttons with a `data-cc` attribute also stop working after a page change, unless they are inside an element with `transition:persist`. See [Troubleshooting](/additional/troubleshooting.html#the-modals-disappear-after-client-side-navigation).
:::

### Angular

Angular doesn't load CSS from TypeScript files, so remove the CSS import from the config file (`src/app/cookieconsent-config.ts`) and add the stylesheet to your global styles, `src/styles.css`:

```css
@import 'vanilla-cookieconsent/dist/cookieconsent.css';
```

Call it after the first render, in your root component (`src/app/app.ts`, or `app.component.ts` before Angular 20):

```typescript
import { Component, afterNextRender } from '@angular/core';
import { runCookieConsent } from './cookieconsent-config';

@Component({ /* ... */ })
export class App {
    constructor() {
        afterNextRender(() => {
            runCookieConsent();
        });
    }
}
```

`afterNextRender` (Angular 17+) never runs on the server, so this works with SSR.

## 4. Add a preferences button

Let users change their choice later, for example from a link in your footer. Import `showPreferences()` and call it on click:

::: code-group

```jsx [React / Next.js / Solid]
import { showPreferences } from 'vanilla-cookieconsent';

// ...
<button type="button" onClick={() => showPreferences()}>
    Cookie preferences
</button>
```

```vue [Vue / Nuxt]
<script setup>
import { showPreferences } from 'vanilla-cookieconsent';
</script>

<template>
    <button type="button" @click="showPreferences()">
        Cookie preferences
    </button>
</template>
```

```svelte [Svelte]
<script>
    import { showPreferences } from 'vanilla-cookieconsent';
</script>

<button type="button" onclick={() => showPreferences()}>
    Cookie preferences
</button>
```

```typescript [Angular]
import { Component } from '@angular/core';
import { showPreferences } from 'vanilla-cookieconsent';

@Component({
    selector: 'app-footer',
    template: `<button type="button" (click)="openPreferences()">Cookie preferences</button>`
})
export class Footer {
    openPreferences() {
        showPreferences();
    }
}
```

:::

In Next.js, the component with the button needs `'use client'`, like any component with an `onClick`.

In Astro, whose pages are plain HTML, add the [`data-cc`](/advanced/custom-attribute) attribute instead:

```html
<button type="button" data-cc="show-preferencesModal">Cookie preferences</button>
```

In the other frameworks, prefer `showPreferences()`: the `data-cc` attribute only works on elements that are on the page when `runCookieConsent()` runs, so it misses buttons that your app renders later.

## 5. Load your scripts after consent

Showing the banner is not enough: scripts that set cookies must not run until the user accepts them. In an app, the simplest way is to load them from the [`onConsent`](/reference/configuration-reference.html#onconsent) and [`onChange`](/reference/configuration-reference.html#onchange) callbacks:

```javascript{2,4-7,11-12}
import 'vanilla-cookieconsent/dist/cookieconsent.css';
import { run, acceptedCategory, loadScript } from 'vanilla-cookieconsent';

const loadAnalytics = () => {
    if (acceptedCategory('analytics'))
        loadScript('https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX');
};

export const runCookieConsent = () => {
    return run({
        onConsent: loadAnalytics,
        onChange: loadAnalytics,
        // ... the rest of your config
    });
};
```

`onConsent` runs on every page load once the user has made a choice, and `onChange` when they change it later. `loadScript()` adds each script only once. Script tags in your HTML can be blocked too: see [Scripts management](/advanced/manage-scripts).
