import { Component, afterNextRender } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { runCookieConsent } from './cookieconsent-config';
import { CookieButton } from './cookie-button';

@Component({
    selector: 'app-root',
    imports: [RouterLink, RouterOutlet, CookieButton],
    template: `
        <header>
            <nav>
                <a routerLink="/">Home</a> | <a routerLink="/about">About</a>
            </nav>
        </header>

        <main>
            <router-outlet />
        </main>

        <footer>
            <app-cookie-button />
        </footer>
    `
})
export class App {
    constructor() {
        // never runs on the server, so this works with SSR (Angular 17+)
        afterNextRender(() => {
            runCookieConsent();
        });
    }
}
