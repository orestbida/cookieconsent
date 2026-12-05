<script>
    import { onMount } from 'svelte';
    import { runCookieConsent } from '../lib/cookieconsent-config';
    import CookieButton from '../lib/CookieButton.svelte';

    let { children } = $props();

    onMount(() => {
        runCookieConsent();
    });
</script>

<header>
    <nav>
        <a href="/">Home</a> | <a href="/about">About</a>
    </nav>
</header>

<main>
    {@render children()}
</main>

<footer>
    <CookieButton />
</footer>
