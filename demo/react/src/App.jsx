import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router';
import { showPreferences } from 'vanilla-cookieconsent';
import { runCookieConsent } from './cookieconsent-config';
import Home from './pages/Home';
import About from './pages/About';

export default function App() {
    useEffect(() => {
        // StrictMode runs this twice in development: the plugin still starts once
        runCookieConsent();
    }, []);

    return (
        <BrowserRouter>
            <header>
                <nav>
                    <Link to="/">Home</Link> | <Link to="/about">About</Link>
                </nav>
            </header>

            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                </Routes>
            </main>

            <footer>
                <button type="button" onClick={() => showPreferences()}>
                    Cookie preferences
                </button>
            </footer>
        </BrowserRouter>
    );
}
