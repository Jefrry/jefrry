import { getPublishedPages } from '~/constants/site/publishedPages';

type MetricaCommand = [counter: number, method: string, ...args: unknown[]];
type Metrica = ((...command: MetricaCommand) => void) & { a?: IArguments[]; l?: number };

declare global {
  interface Window {
    ym?: Metrica;
  }
}

export default defineNuxtPlugin((nuxtApp) => {
  const id = String(useRuntimeConfig().public.yandexMetricaId);
  const local = /^(localhost|.*\.localhost|127(?:\.\d+){3}|\[::1\]|0\.0\.0\.0)$/i.test(location.hostname);
  const counter = Number(id);
  if (import.meta.dev || local || !/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(counter)) {
    return { provide: { metricaGoal: (_name: string, _params?: Record<string, string>) => {} } };
  }

  const route = useRoute();
  const router = useRouter();
  const error = useError();
  const choice = useState<'declined' | 'accepted' | null>('analytics-choice', () => null);
  const { language } = useLanguage();
  const head = nuxtApp.vueApp.runWithContext(() => injectHead());
  const publishedPages = new Set(getPublishedPages(router.getRoutes()));
  const documentUrl = new URL(location.href);
  const documentReferrer = document.referrer;
  const allowed = computed(() => choice.value === 'accepted'
    && !error.value
    && publishedPages.has(router.currentRoute.value.path.replace(/\/?$/, '/')));

  let mounted = false;
  let changingPage = false;
  let pageVersion = 0;
  let active = false;
  let firstDocumentView = true;
  let previousPath: string | undefined;
  let tagLoad: Promise<boolean> | undefined;
  const pendingGoals: [name: string, params: Record<string, string>][] = [];

  function command(method: string, ...args: unknown[]) {
    try {
      if (!window.ym) return false;
      window.ym(counter, method, ...args);
      return true;
    } catch {
      return false;
    }
  }

  function loadTag() {
    tagLoad ??= new Promise<boolean>((resolve) => {
      const queue: IArguments[] = [];
      const originalPush = queue.push;
      const bootstrap: Metrica = Object.assign(function () {
        queue.push(arguments);
      }, { a: queue, l: Date.now() });
      window.ym = bootstrap;

      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://mc.yandex.ru/metrika/tag.js';

      function finish(success: boolean) {
        // The SDK can subscribe to the bootstrap queue without replacing ym.
        const loaded = success && typeof window.ym === 'function'
          && (window.ym !== bootstrap || (typeof queue.push === 'function' && queue.push !== originalPush));
        if (!loaded) {
          if (window.ym === bootstrap) delete window.ym;
          script.remove();
        }
        resolve(loaded);
      }

      script.addEventListener('load', () => finish(true), { once: true });
      script.addEventListener('error', () => finish(false), { once: true });
      try {
        document.head.append(script);
      } catch {
        finish(false);
      }
    }).catch(() => false).then((loaded) => {
      if (!loaded) {
        tagLoad = undefined;
        pendingGoals.length = 0;
      }
      return loaded;
    });
    return tagLoad;
  }

  function stopCounter() {
    pageVersion++;
    previousPath = undefined;
    pendingGoals.length = 0;
    if (!active) return;
    active = false;
    command('destruct');
  }

  function canTrackPage() {
    return allowed.value && !changingPage && route.path === router.currentRoute.value.path;
  }

  function trackGoal(name: string, params: Record<string, string> = {}) {
    if (!canTrackPage()) return;
    const goalParams = { language: language.value, page_path: route.path, ...params };
    if (active) command('reachGoal', name, goalParams);
    else if (tagLoad || !mounted) pendingGoals.push([name, goalParams]);
  }

  async function trackPage() {
    const path = route.path;
    if (!mounted || !canTrackPage() || path === previousPath) return;
    const version = pageVersion;
    try {
      if (!await loadTag()) return;
      await nextTick();
      // Let page metadata and disposal of the previous page settle before reading the title.
      await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
      await head?.render();
    } catch {
      return;
    }
    if (version !== pageVersion || !canTrackPage() || path !== route.path || path === previousPath) return;

    const useDocumentAttribution = firstDocumentView && path === documentUrl.pathname;
    let previousPage = previousPath;
    let referer = previousPath ? new URL(previousPath, location.origin).href : '';
    if (useDocumentAttribution && documentReferrer) {
      referer = documentReferrer;
      const source = new URL(referer);
      if (source.origin === location.origin) {
        previousPage = source.pathname;
        referer = `${source.origin}${source.pathname}`;
      }
    }
    const url = new URL(path, location.origin);
    if (useDocumentAttribution) {
      url.search = documentUrl.search;
      url.searchParams.delete('category');
    }
    // The SDK falls back to document.referrer for empty values and omits self-referrers.
    const referrer = referer || url.href;
    if (!active) {
      active = command('init', {
        defer: true,
        webvisor: false,
        clickmap: false,
        trackLinks: false,
        accurateTrackBounce: true,
        url: url.href,
        referrer,
      });
      if (!active) return;
    }

    command('hit', url.href, {
      title: document.title,
      referrer,
      params: {
        language: language.value,
        page_path: path,
        ...(previousPage === undefined ? {} : { previous_page: previousPage }),
      },
    });
    firstDocumentView = false;
    previousPath = path;
    for (const [name, params] of pendingGoals.splice(0)) command('reachGoal', name, params);
  }

  onNuxtReady(() => {
    mounted = true;
    void trackPage();
  });
  watch(allowed, (canTrack) => {
    if (canTrack) void trackPage();
    else stopCounter();
  }, { flush: 'sync' });
  nuxtApp.hook('page:start', () => {
    changingPage = true;
    pageVersion++;
  });
  nuxtApp.hook('page:finish', () => {
    changingPage = false;
    // Nuxt waits for this hook before completing navigation and restoring scroll.
    void trackPage();
  });
  // Nuxt's route updates after the new page resolves, including reused pages.
  watch(() => route.path, trackPage, { flush: 'post' });

  return { provide: { metricaGoal: trackGoal } };
});
