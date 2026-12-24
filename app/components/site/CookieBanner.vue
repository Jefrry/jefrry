<script setup lang="ts">
const { privacyPath, text } = useLanguage();
const choice = useState<'declined' | 'accepted' | null>('analytics-choice', () => null);
</script>

<template>
  <div v-if="choice === null" class="pointer-events-none sticky bottom-0 z-40 px-3 py-3 sm:px-5 sm:py-5">
    <aside aria-labelledby="cookie-description" class="pointer-events-auto max-h-[calc(100dvh-24px)] w-full max-w-sm overflow-y-auto rounded-lg border border-line bg-ocean p-4 text-sm shadow-lg sm:max-h-[calc(100dvh-40px)]">
      <p id="cookie-description">{{ text.cookieBanner.description }}</p>

      <NuxtLink :to="privacyPath" class="mt-2 inline-block text-accent underline transition-none">{{ text.privacyPolicy }}</NuxtLink>

      <div class="mt-4 grid grid-cols-2 gap-3">
        <button type="button" class="cursor-pointer rounded border border-accent px-2 py-2 hover:bg-line" @click="choice = 'declined'">{{ text.cookieBanner.decline }}</button>

        <button type="button" class="cursor-pointer rounded border border-accent px-2 py-2 hover:bg-line" @click="choice = 'accepted'">{{ text.cookieBanner.accept }}</button>
      </div>
    </aside>
  </div>
</template>
