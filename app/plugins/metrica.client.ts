import { PRIVACY_ROUTES } from '~/constants/privacy/privacyRoutes';
import { getPublishedPages } from '~/constants/site/publishedPages';
import { copyMetricaCampaign, getMetricaGoalParams, getMetricaReferrerPath, isPublishedMetricaPath } from '~/utils/site/metricaPayload';
import type { NuxtApp } from '#app';
import type { RouteLocationNormalized } from 'vue-router';

type MetricaCommand = [counter: number, method: string, ...args: unknown[]];
type Metrica = ((...command: MetricaCommand) => void) & { a?: IArguments[]; l?: number };

type MetricaWindow = Window & {
  ym?: Metrica;
  [disableCounterKey: `disableYaCounter${number}`]: boolean | undefined;
};

function keepRetriesInFrame(target: Window) {
  let storage: Storage;
  try {
    storage = target.localStorage;
  } catch {
    return;
  }

  // The SDK persists this queue across documents. Discard it with each counter.
  const retryKey = '_ym_retryReqs';
  let retries: string | null = null;
  const frameStorage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> = {
    getItem(key) {
      return key === retryKey ? retries : storage.getItem(key);
    },
    setItem(key, value) {
      if (key === retryKey) retries = value;
      else storage.setItem(key, value);
    },
    removeItem(key) {
      if (key === retryKey) retries = null;
      else storage.removeItem(key);
    },
  };
  Object.defineProperty(target, 'localStorage', { value: frameStorage });
}

function scheduleNonBounce(send: () => void) {
  const listeners = new AbortController();
  const options = { signal: listeners.signal, passive: true };
  let remaining = 15_000;
  let startedAt = 0;
  let timer: number | undefined;

  function cancel() {
    window.clearTimeout(timer);
    listeners.abort();
  }

  function resume() {
    if (timer !== undefined || document.hidden) return;
    startedAt = performance.now();
    timer = window.setTimeout(() => {
      cancel();
      send();
    }, remaining);
  }

  function pause() {
    if (timer === undefined) return;
    remaining = Math.max(0, remaining - (performance.now() - startedAt));
    window.clearTimeout(timer);
    timer = undefined;
  }

  window.addEventListener('focus', resume, options);
  window.addEventListener('blur', pause, options);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
    else if (document.hasFocus()) resume();
  }, options);
  for (const event of ['click', 'mousemove', 'keydown', 'scroll']) {
    document.addEventListener(event, resume, options);
  }

  return cancel;
}

function setup(nuxtApp: NuxtApp) {
  const config = useRuntimeConfig().public;
  const id = String(config.yandexMetricaId);
  const counter = Number(id);

  function canUseCounter() {
    const local = /^(localhost|.*\.localhost|127(?:\.\d+){3}|\[::1\]|0\.0\.0\.0)$/i.test(location.hostname);
    return !import.meta.dev && !local && String(config.yandexMetricaId) === id
      && /^[1-9]\d*$/.test(id) && Number.isSafeInteger(counter);
  }

  if (!canUseCounter()) {
    return { provide: { metricaGoal: (_name: string, _params?: Record<string, string>) => {} } };
  }

  const route = useRoute();
  const router = useRouter();
  const error = useError();
  const { choice, refresh: refreshConsent } = nuxtApp.$analyticsConsent;
  const { language } = useLanguage();
  const head = nuxtApp.vueApp.runWithContext(() => injectHead());
  const trackablePaths = new Set(getPublishedPages(router.getRoutes()));
  for (const path of PRIVACY_ROUTES) trackablePaths.delete(path);
  const documentUrl = new URL(location.href);
  const documentReferrerPath = getMetricaReferrerPath(document.referrer, location.origin, trackablePaths);
  const disableCounterKey = `disableYaCounter${counter}` as const;
  const excludedDestination = shallowRef<RouteLocationNormalized>();

  function isTrackableRoute(to: RouteLocationNormalized) {
    return to.matched.length > 0 && isPublishedMetricaPath(to.path, trackablePaths);
  }

  const trackablePage = computed(() => !excludedDestination.value
    && !error.value
    && isTrackableRoute(router.currentRoute.value));

  let mounted = false;
  let leavingDocument = false;
  let changingPage = false;
  let pageVersion = 0;
  let active = false;
  let firstDocumentView = isPublishedMetricaPath(documentUrl.pathname, trackablePaths) && !error.value;
  let previousPath: string | undefined;
  let tag: { target: MetricaWindow; ready: Promise<boolean>; dispose: () => void } | undefined;
  let cancelNonBounce: (() => void) | undefined;
  const pendingGoals: [name: string, params: Record<string, string>][] = [];

  function command(method: string, ...args: unknown[]) {
    try {
      if (!tag?.target.ym) return false;
      tag.target.ym(counter, method, ...args);
      return true;
    } catch {
      return false;
    }
  }

  function loadTag() {
    if (tag) return tag.ready;

    // A real document with no referrer keeps the SDK's implicit reads away
    // from the page URL. An about:blank frame inherits the creating page as referrer.
    const frameUrl = new URL('/metrica-frame.html', location.origin);
    const frame = document.createElement('iframe');
    frame.hidden = true;
    frame.referrerPolicy = 'no-referrer';
    frame.src = frameUrl.href;
    const loading = new AbortController();
    const frameReady = new Promise<boolean>(resolve => {
      loading.signal.addEventListener('abort', () => resolve(false), { once: true });
      frame.addEventListener('load', () => resolve(true), { once: true, signal: loading.signal });
    });
    document.body.append(frame);
    const target = frame.contentWindow as MetricaWindow | null;
    if (!target) {
      loading.abort();
      frame.remove();
      return frameReady;
    }
    const ready = frameReady.then(loaded => {
      const frameDocument = frame.contentDocument;
      if (!loaded || loading.signal.aborted || !frameDocument
        || frameDocument.URL !== frameUrl.href || frameDocument.referrer) return false;

      target[disableCounterKey] = true;
      keepRetriesInFrame(target);
      const queue: IArguments[] = [];
      const originalPush = queue.push;
      const bootstrap: Metrica = Object.assign(function () {
        queue.push(arguments);
      }, { a: queue, l: Date.now() });
      target.ym = bootstrap;

      return new Promise<boolean>(resolve => {
        const script = frameDocument.createElement('script');
        script.async = true;
        script.referrerPolicy = 'no-referrer';
        script.src = 'https://mc.yandex.ru/metrika/tag.js';

        script.addEventListener('load', () => {
          // The SDK can subscribe to the bootstrap queue without replacing ym.
          resolve(typeof target.ym === 'function' && (target.ym !== bootstrap || queue.push !== originalPush));
        }, { once: true, signal: loading.signal });
        script.addEventListener('error', () => resolve(false), { once: true, signal: loading.signal });
        loading.signal.addEventListener('abort', () => resolve(false), { once: true });
        frameDocument.head.append(script);
      });
    }).catch(() => false);
    const instance = {
      target,
      ready,
      dispose() {
        loading.abort();
        frame.remove();
      },
    };
    tag = instance;
    void ready.then((loaded) => {
      if (!loaded && tag === instance) {
        tag = undefined;
        pendingGoals.length = 0;
        instance.dispose();
      }
    });
    return ready;
  }

  function stopCounter() {
    pageVersion++;
    previousPath = undefined;
    pendingGoals.length = 0;
    cancelNonBounce?.();
    cancelNonBounce = undefined;
    if (!tag) return;
    tag.target[disableCounterKey] = true;
    if (active) command('destruct');
    active = false;
    tag.dispose();
    tag = undefined;
  }

  function canTrackPage() {
    // Same-document storage changes do not dispatch a storage event here.
    refreshConsent();
    return !leavingDocument && trackablePage.value && choice.value === 'accepted' && canUseCounter()
      && !changingPage && route.path === router.currentRoute.value.path && route.path === location.pathname;
  }

  function trackGoal(name: string, params: Record<string, string> = {}) {
    if (!canTrackPage()) return;
    const safeParams = getMetricaGoalParams(name, params, language.value);
    if (!safeParams) return;
    const goalParams = { ...safeParams, language: language.value, page_path: route.path };
    if (active) command('reachGoal', name, goalParams);
    else if (tag || !mounted) pendingGoals.push([name, goalParams]);
  }

  async function trackPage() {
    const path = route.path;
    if (!mounted || !canTrackPage() || path === previousPath) return;
    const version = pageVersion;
    try {
      if (!await loadTag() || version !== pageVersion) return;
      await nextTick();
      // Let page metadata and disposal of the previous page settle before reading the title.
      await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
      await head?.render();
    } catch {
      return;
    }
    if (version !== pageVersion || !canTrackPage() || path !== route.path || path === previousPath) return;

    const useDocumentAttribution = firstDocumentView && path === documentUrl.pathname;
    const url = new URL(path, location.origin);
    const previousPage = previousPath ?? (useDocumentAttribution ? documentReferrerPath : undefined);
    const referer = previousPage ? `${location.origin}${previousPage}` : undefined;
    if (!tag) return;
    try {
      // Automatic requests and goals can use location.href. Keep the SDK's URL
      // in sync with the tracked path, with no campaign data in the frame history.
      if (tag.target.location.href !== url.href) tag.target.history.replaceState(null, '', url.href);
    } catch {
      stopCounter();
      return;
    }
    if (useDocumentAttribution) copyMetricaCampaign(documentUrl, url);

    if (!active) {
      tag.target[disableCounterKey] = false;
      active = command('init', {
        defer: true,
        webvisor: false,
        clickmap: false,
        trackLinks: false,
        accurateTrackBounce: false,
        trackHash: false,
        ecommerce: false,
      });
      if (!active) {
        tag.target[disableCounterKey] = true;
        return;
      }
      // Check consent at dispatch time, including localStorage property mutations.
      cancelNonBounce = scheduleNonBounce(() => {
        refreshConsent();
        if (active && trackablePage.value && choice.value === 'accepted' && canUseCounter()
          && isPublishedMetricaPath(location.pathname, trackablePaths)) command('notBounce');
      });
    }

    command('hit', url.href, {
      title: document.title,
      referer,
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
  watch([trackablePage, choice], ([trackable, decision]) => {
    if (!trackable) firstDocumentView = false;
    if (trackable && decision === 'accepted') void trackPage();
    else stopCounter();
  }, { flush: 'sync' });

  router.beforeEach((to) => {
    if (!isTrackableRoute(to)) excludedDestination.value = to;
  });
  function clearExcludedDestination(to: RouteLocationNormalized) {
    const pending = excludedDestination.value;
    if (pending && (pending === to || pending === to.redirectedFrom)) excludedDestination.value = undefined;
  }
  router.afterEach((to, _from, failure) => {
    if (failure) clearExcludedDestination(to);
    else excludedDestination.value = undefined;
  });
  router.onError((_error, to) => clearExcludedDestination(to));

  window.addEventListener('popstate', () => {
    // The address changes before Vue Router runs any asynchronous guards.
    if (!isPublishedMetricaPath(location.pathname, trackablePaths)) {
      firstDocumentView = false;
      stopCounter();
    } else {
      void trackPage();
    }
  });

  window.addEventListener('pagehide', () => {
    leavingDocument = true;
    firstDocumentView = false;
    stopCounter();
  });
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    leavingDocument = false;
    void trackPage();
  });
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
}

export default defineNuxtPlugin({ dependsOn: ['analytics-consent'], setup });
