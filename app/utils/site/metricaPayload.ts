import { PROFILES } from '~/constants/profile/profile';
import { PROJECTS } from '~/constants/projects/projects';
import type { Language } from '~/types/language/language';

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
const MARKETING_LABEL = /^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N} ._-]{0,99}$/u;
const INVISIBLE_CHARACTER = /\p{Default_Ignorable_Code_Point}/u;
const PHONE_LIKE = /(?:\p{Nd}[ ._-]*){7,}/u;

export function copyMetricaCampaign(source: URL, page: URL) {
  for (const key of UTM_KEYS) {
    // URLSearchParams decodes once. Percent escapes left over, invalid UTF-8
    // and contact punctuation all fail the label allowlist.
    const values = source.searchParams.getAll(key);
    const value = values[0];
    if (values.length !== 1 || !value || !MARKETING_LABEL.test(value) || INVISIBLE_CHARACTER.test(value)) continue;
    const phoneCandidate = value.normalize('NFKD').replace(/\p{M}/gu, '');
    if (!PHONE_LIKE.test(phoneCandidate)) {
      page.searchParams.set(key, value);
    }
  }
}

function httpUrl(value: string) {
  try {
    const url = new URL(value);
    if (['https:', 'http:'].includes(url.protocol) && !url.username && !url.password) return url;
  } catch {
    return undefined;
  }
}

export function isPublishedMetricaPath(path: string, publishedPages: ReadonlySet<string>) {
  return publishedPages.has(path.replace(/\/?$/, '/'));
}

export function getMetricaReferrerPath(value: string, origin: string, publishedPages: ReadonlySet<string>) {
  const url = httpUrl(value);
  // A third-party hostname can itself contain visitor data.
  if (url?.origin === origin && isPublishedMetricaPath(url.pathname, publishedPages)) return url.pathname;
}

export function getMetricaGoalParams(
  name: string,
  params: Record<string, string>,
  language: Language,
): Record<string, string> | undefined {
  switch (name) {
    case 'resume_download':
      if (params.file_path === PROFILES[language].resume.href) return { file_path: params.file_path };
      return;
    case 'project_source_click': {
      const project = PROJECTS.find(project => project.id === params.project_id);
      const target = project?.externalUrl && httpUrl(project.externalUrl);
      if (!project || !target) return;
      return {
        project_id: project.id,
        target_url: `${target.origin}${target.pathname}`,
        target_host: target.host,
      };
    }
    case 'contact_click':
      if (params.channel && params.placement
        && ['email', 'github', 'telegram'].includes(params.channel) && ['hero', 'footer'].includes(params.placement)) {
        return { channel: params.channel, placement: params.placement };
      }
      return;
    case 'language_switch':
      if (params.from_language === language && (params.to_language === 'ru' || params.to_language === 'en')) {
        return { from_language: language, to_language: params.to_language };
      }
  }
}
