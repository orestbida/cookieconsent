import { Component } from '@angular/core';
import { showPreferences } from 'vanilla-cookieconsent';

@Component({
    selector: 'app-cookie-button',
    template: `<button type="button" (click)="openPreferences()">Cookie preferences</button>`
})
export class CookieButton {
    openPreferences() {
        showPreferences();
    }
}
