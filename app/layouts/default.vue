<script setup lang="ts">
import Header from '~/components/site/Header.vue';
import Footer from '~/components/site/Footer.vue';
import CookieBanner from '~/components/site/CookieBanner.vue';

const { text } = useLanguage();
const cookieSettingsOpen = ref(false);
let cookieSettingsButton: HTMLElement | null = null;

function openCookieSettings(event: MouseEvent) {
  cookieSettingsButton = event.currentTarget as HTMLElement;
  cookieSettingsOpen.value = true;
}

function closeCookieSettings() {
  cookieSettingsOpen.value = false;
  cookieSettingsButton?.focus();
  cookieSettingsButton = null;
}
</script>

<template>
  <div id="top">
    <a href="#main" class="fixed left-5 top-3 z-50 -translate-y-24 rounded bg-ink px-4 py-2 text-ocean focus:translate-y-0">{{ text.skip }}</a>

    <Header />

    <slot />

    <Footer @open-cookie-settings="openCookieSettings" />

    <ClientOnly>
      <CookieBanner :settings-open="cookieSettingsOpen" @close-settings="closeCookieSettings" />
    </ClientOnly>
  </div>
</template>
