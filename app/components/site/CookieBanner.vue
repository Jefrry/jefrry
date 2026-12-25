<script setup lang="ts">
const { privacyPath, text } = useLanguage();
const { choice, choose } = useNuxtApp().$analyticsConsent;
const props = defineProps<{ settingsOpen: boolean }>();
const emit = defineEmits<{ closeSettings: [] }>();
const card = useTemplateRef<HTMLElement>('card');

watch([card, () => props.settingsOpen], ([element, open]) => {
  if (open) element?.focus();
}, { flush: 'post' });

function select(decision: Parameters<typeof choose>[0]) {
  choose(decision);
  if (props.settingsOpen) emit('closeSettings');
}
</script>

<template>
  <div v-if="choice === null || settingsOpen" class="pointer-events-none sticky bottom-0 z-40 px-3 py-3 sm:px-5 sm:py-5">
    <aside ref="card" tabindex="-1" aria-labelledby="cookie-description" class="pointer-events-auto max-h-[calc(100dvh-24px)] w-full max-w-sm overflow-y-auto rounded-lg border border-line bg-ocean p-4 text-sm shadow-lg sm:max-h-[calc(100dvh-40px)]">
      <p id="cookie-description">{{ text.cookieBanner.description }}</p>

      <NuxtLink :to="privacyPath" class="mt-2 inline-block text-accent underline transition-none">{{ text.privacyPolicy }}</NuxtLink>

      <div class="mt-4 grid grid-cols-2 gap-3">
        <button type="button" class="cursor-pointer rounded border border-accent px-2 py-2 hover:bg-line" @click="select('declined')">{{ text.cookieBanner.decline }}</button>

        <button type="button" class="cursor-pointer rounded border border-accent px-2 py-2 hover:bg-line" @click="select('accepted')">{{ text.cookieBanner.accept }}</button>
      </div>
    </aside>
  </div>
</template>
