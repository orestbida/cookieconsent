import Link from 'next/link';
import CookieConsentBanner from './CookieConsentBanner';
import CookieButton from './CookieButton';

export const metadata = {
    title: 'CookieConsent with Next.js'
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <header>
                    <nav>
                        <Link href="/">Home</Link> | <Link href="/about">About</Link>
                    </nav>
                </header>

                <main>{children}</main>

                <footer>
                    <CookieButton />
                </footer>

                <CookieConsentBanner />
            </body>
        </html>
    );
}
