'use client';

import { showPreferences } from 'vanilla-cookieconsent';

export default function CookieButton() {
    return (
        <button type="button" onClick={() => showPreferences()}>
            Cookie preferences
        </button>
    );
}
