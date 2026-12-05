<script setup>
import { onMounted } from 'vue';
import { runCookieConsent } from './cookieconsent-config';
import CookieButton from './CookieButton.vue';

onMounted(() => {
    runCookieConsent();
});
</script>

<template>
    <header>
        <nav>
            <RouterLink to="/">Home</RouterLink> | <RouterLink to="/about">About</RouterLink>
        </nav>
    </header>

    <main>
        <RouterView />
    </main>

    <footer>
        <CookieButton />
    </footer>
</template>
