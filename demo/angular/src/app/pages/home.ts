import { Component } from '@angular/core';

@Component({
    selector: 'app-home',
    template: `
        <h1>CookieConsent with Angular</h1>
        <p>Accept or reject the cookies, then open the About page: the banner and your choice stay the same across pages. <code>analytics.js</code> loads only after you accept the analytics category, and only once: check the browser console.</p>
    `
})
export class Home {}
