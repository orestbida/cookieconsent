# Demos

Working examples of CookieConsent.

## Frameworks

The code follows the [Installation](https://cookieconsent.orestbida.com/essential/installation.html) guide, and uses the published `vanilla-cookieconsent` package. Each demo shows the consent banner, a button that opens the preferences modal, and a script (`analytics.js`) that loads only after the user accepts the analytics category: check the browser console.

| Demo | Run it |
| --- | --- |
| [React](react) | `npm install`, then `npm run dev` |
| [Next.js](next) | `npm install`, then `npm run dev` |
| [Vue](vue) | `npm install`, then `npm run dev` |
| [Nuxt](nuxt) | `npm install`, then `npm run dev` |
| [SvelteKit](sveltekit) | `npm install`, then `npm run dev` |
| [Solid](solid) | `npm install`, then `npm run dev` |
| [Astro](astro) | `npm install`, then `npm run dev` |
| [Angular](angular) | `npm install`, then `npm start` |

## Plain HTML

These use the files in the repository's `dist` folder, so serve the repository's root folder with any web server (for example `npx serve`) and open `/demo/html/basic/`.

- [basic](html/basic): a basic setup
- [gtm](html/gtm): Google Tag Manager with consent mode
- [iframemanager](html/iframemanager): blocking iframes with [iframemanager](https://github.com/orestbida/iframemanager)
