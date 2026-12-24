type AnalyticsDecision = 'declined' | 'accepted';

interface ConsentRecord {
  decision: AnalyticsDecision;
  version: number;
  chosenAt: number;
  expiresAt: number;
}

const STORAGE_KEY = 'analytics-choice';
// Increment when the consent terms change materially in either language.
const TERMS_VERSION = 1;
const MAX_TIMEOUT = 2_147_483_647;
const STORAGE_CHECK_INTERVAL = 1000;

function expiryAfterSixMonths(chosenAt: number) {
  // Use UTC calendar dates so the deadline survives timezone and DST changes.
  const expiry = new Date(chosenAt);
  const day = expiry.getUTCDate();
  expiry.setUTCMonth(expiry.getUTCMonth() + 6, 1);
  const lastDay = new Date(expiry);
  lastDay.setUTCMonth(expiry.getUTCMonth() + 1, 0);
  return expiry.setUTCDate(Math.min(day, lastDay.getUTCDate()));
}

function readConsent(): ConsentRecord | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) return null;

  const now = Date.now();
  try {
    const record: Partial<ConsentRecord> | null = JSON.parse(raw);
    if ((record?.decision === 'accepted' || record?.decision === 'declined')
      && record.version === TERMS_VERSION
      && typeof record.chosenAt === 'number'
      && Number.isSafeInteger(record.chosenAt)
      && record.chosenAt >= 0
      && record.chosenAt <= now
      && record.expiresAt === expiryAfterSixMonths(record.chosenAt)
      && record.expiresAt > now) {
      return {
        decision: record.decision,
        version: record.version,
        chosenAt: record.chosenAt,
        expiresAt: record.expiresAt,
      };
    }
  } catch {
    return null;
  }
  return null;
}

function observeLocalConsent(storage: Storage, refresh: () => void) {
  const methods = Storage.prototype;
  const { clear, removeItem, setItem } = methods;

  // The document performing a storage operation does not receive a storage event.
  methods.clear = function (this: Storage) {
    clear.call(this);
    if (this === storage) refresh();
  };
  methods.removeItem = function (this: Storage, ...args: Parameters<Storage['removeItem']>) {
    removeItem.apply(this, args);
    if (this === storage) refresh();
  };
  methods.setItem = function (this: Storage, ...args: Parameters<Storage['setItem']>) {
    setItem.apply(this, args);
    if (this === storage) refresh();
  };
}

export default defineNuxtPlugin({
  name: 'analytics-consent',
  setup(nuxtApp) {
    const record = shallowRef<ConsentRecord | null>(null);
    const choice = computed(() => record.value?.decision ?? null);
    let storageAvailable = true;
    let consentTimer: number | undefined;

    function scheduleRefresh() {
      window.clearTimeout(consentTimer);
      if (!record.value) return;
      // Also detect changes through property assignment or browser storage controls.
      const maxDelay = storageAvailable ? STORAGE_CHECK_INTERVAL : MAX_TIMEOUT;
      const delay = Math.min(record.value.expiresAt - Date.now(), maxDelay);
      consentTimer = window.setTimeout(refresh, delay);
    }

    function refresh() {
      if (storageAvailable) {
        try {
          record.value = readConsent();
        } catch {
          storageAvailable = false;
        }
      }
      if (record.value && Date.now() >= record.value.expiresAt) record.value = null;
      scheduleRefresh();
    }

    function choose(decision: AnalyticsDecision) {
      const chosenAt = Date.now();
      const next = {
        decision,
        version: TERMS_VERSION,
        chosenAt,
        expiresAt: expiryAfterSixMonths(chosenAt),
      };
      if (storageAvailable) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          storageAvailable = false;
        }
      }
      record.value = next;
      scheduleRefresh();
    }

    refresh();
    if (storageAvailable) {
      try {
        observeLocalConsent(localStorage, refresh);
      } catch {
        // The timer still revalidates the record if Storage methods are read-only.
      }
    }
    window.addEventListener('storage', (event) => {
      if (event.key === STORAGE_KEY || event.key === null) refresh();
    });
    window.addEventListener('focus', refresh);
    window.addEventListener('pageshow', refresh);
    document.addEventListener('visibilitychange', refresh);
    nuxtApp.$router.beforeEach(() => refresh());

    return { provide: { analyticsConsent: { choice, choose, refresh } } };
  },
});
