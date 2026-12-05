# Introduction
CookieConsent is a free, open-source plugin that shows a consent banner and holds back your scripts, and the cookies they set, until the user accepts them. It is written in vanilla JavaScript and works with any website or framework.

## Is CookieConsent the right tool for you?
Before you start, keep in mind that: <br><br>

<CheckListItem title="CookieConsent requires basic knowledge of JavaScript" type="i"/>
<CheckListItem title="CookieConsent does not have default categories or translations" type="i"/>
<CheckListItem title="CookieConsent is not a CMP" type="x"/>
<CheckListItem title="CookieConsent does not store Consent Records" type="x"/>
<CheckListItem title='CookieConsent does not implement the IAB Framework - TCF' type="x"/>

:::warning Google Ads related products
Google AdSense, Ad Manager and AdMob require a Google-certified CMP to show ads to visitors in the EEA and the UK, so they don't work with CookieConsent there. [Read more.](https://github.com/orestbida/cookieconsent/issues/562)
:::

v3 supports modern browsers only. If you need to support old browsers such as IE10, v2 still gets bug fixes, but no new features.

## Where to start
- [Getting Started](/essential/getting-started): add the plugin to a plain HTML website.
- [Installation](/essential/installation): add it to React, Vue, Next.js, Angular and other frameworks.

## More questions?
Check the [FAQ](/additional/faq.html) section or open a [new discussion](https://github.com/orestbida/cookieconsent/discussions/new) on GitHub.

<script setup>
import CheckListItem from "../components/CheckListItem.vue"
</script>
