import { PRIVACY_POLICY, PRIVACY_UPDATED_AT } from '~/constants/privacy/privacyPolicy';

export function usePrivacyPolicy() {
  const { language } = useLanguage();
  const policy = computed(() => PRIVACY_POLICY[language.value]);
  const formattedDate = computed(() => new Intl.DateTimeFormat(language.value, {
    dateStyle: 'long', timeZone: 'UTC',
  }).format(new Date(`${PRIVACY_UPDATED_AT}T00:00:00Z`)));

  usePageMetadata(() => ({ title: policy.value.title, description: policy.value.description }));
  useSeoMeta({ robots: 'noindex, follow' });

  return { policy, formattedDate };
}
