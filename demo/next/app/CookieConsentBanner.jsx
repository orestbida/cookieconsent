'use client';

import { useEffect } from 'react';
import { runCookieConsent } from './cookieconsent-config';

export default function CookieConsentBanner() {
    useEffect(() => {
        runCookieConsent();
    }, []);

    return null;
}
