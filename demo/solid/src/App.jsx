import { onSettled } from 'solid-js'; // Solid 1.x: onMount
import { showPreferences } from 'vanilla-cookieconsent';
import { runCookieConsent } from './cookieconsent-config';
import { Router } from './router';

export default function App() {
    onSettled(() => {
        runCookieConsent();
    });

    return (
        <Router>
            {props => (
                <>
                    <header>
                        <nav>
                            <a href="/">Home</a> | <a href="/about">About</a>
                        </nav>
                    </header>

                    <main>{props.children}</main>

                    <footer>
                        <button type="button" onClick={() => showPreferences()}>
                            Cookie preferences
                        </button>
                    </footer>
                </>
            )}
        </Router>
    );
}
