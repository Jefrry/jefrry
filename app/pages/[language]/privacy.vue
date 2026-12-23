<script setup lang="ts">
import { usePrivacyPolicy } from '~/composable/privacy/usePrivacyPolicy';
import { PRIVACY_CONTACT, PRIVACY_UPDATED_AT } from '~/constants/privacy/privacyPolicy';

definePageMeta({ validate: validateLanguageRoute });

const { policy, formattedDate } = usePrivacyPolicy();
</script>

<template>
  <main id="main" class="wrap py-12 sm:py-20" tabindex="-1">
    <article class="max-w-3xl">
      <h1 class="wrap-break-word text-2xl font-medium tracking-tight min-[380px]:text-3xl sm:text-5xl">{{ policy.title }}</h1>

      <p class="mt-4 text-sm text-muted">{{ policy.updated }}: <time :datetime="PRIVACY_UPDATED_AT">{{ formattedDate }}</time></p>

      <p class="mt-6 rounded-lg border border-line bg-ocean p-4 text-sm text-ink">{{ policy.draft }}</p>

      <section v-for="section in policy.sections" :key="section.heading" class="mt-10">
        <h2 class="text-2xl font-medium">{{ section.heading }}</h2>

        <p v-for="paragraph in section.paragraphs" :key="paragraph" class="mt-4 text-muted">{{ paragraph }}</p>
      </section>

      <section class="mt-10">
        <h2 class="text-2xl font-medium">{{ policy.contactHeading }}</h2>

        <p class="mt-4 text-muted">{{ policy.contactText }} <a :href="`mailto:${PRIVACY_CONTACT}`" class="break-words text-accent underline">{{ PRIVACY_CONTACT }}</a>.</p>
      </section>

      <section class="mt-10">
        <h2 class="text-2xl font-medium">{{ policy.sourcesHeading }}</h2>

        <ul class="mt-4 list-disc space-y-3 pl-5 text-accent">
          <li v-for="source in policy.sources" :key="source.href">
            <a :href="source.href" class="underline">{{ source.label }}</a>
          </li>
        </ul>
      </section>
    </article>
  </main>
</template>
