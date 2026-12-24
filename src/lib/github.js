import fallbackData from '../data/fallback.json';

const README_URL =
  'https://raw.githubusercontent.com/ashrma0502/My-Projects/main/README.md';
const CACHE_KEY = 'github_portfolio_data_v2';
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes
const FETCH_TIMEOUT_MS = 6000;

const readCache = () => {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      !Array.isArray(parsed.projects) ||
      !Array.isArray(parsed.certificates)
    ) {
      return null;
    }
    const isFresh =
      typeof parsed.cachedAt === 'number' &&
      Date.now() - parsed.cachedAt < CACHE_TTL_MS;
    if (!isFresh) return null;
    return {
      projects: parsed.projects,
      certificates: parsed.certificates,
      source: 'cache',
    };
  } catch {
    return null;
  }
};

const writeCache = (projects, certificates) => {
  try {
    sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ projects, certificates, cachedAt: Date.now() })
    );
  } catch {
    // Ignore storage quota or private-mode access errors.
  }
};

export const normalizeProjects = (projects = []) => {
  return [...projects]
    .filter((p) => p && typeof p.name === 'string')
    .sort((a, b) => {
      const featDiff = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      if (featDiff !== 0) return featDiff;
      const orderA = typeof a.order === 'number' ? a.order : 999;
      const orderB = typeof b.order === 'number' ? b.order : 999;
      return orderA - orderB;
    });
};

export const getFallbackData = () => ({
  projects: normalizeProjects(fallbackData.projects),
  certificates: fallbackData.certificates,
  source: 'fallback',
});

export const fetchGithubData = async ({ signal } = {}) => {
  const cached = readCache();
  if (cached) {
    return {
      ...cached,
      projects: normalizeProjects(cached.projects),
    };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  const forwardAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) {
      clearTimeout(timeoutId);
      throw new DOMException('Aborted', 'AbortError');
    }
    signal.addEventListener('abort', forwardAbort, { once: true });
  }

  try {
    const response = await fetch(README_URL, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`GitHub README request failed (${response.status})`);
    }
    const text = await response.text();

    const projectsMatch = text.match(
      /<!-- PROJECTS_JSON([\s\S]*?)PROJECTS_JSON_END -->/
    );
    const certsMatch = text.match(
      /<!-- CERTIFICATES_JSON([\s\S]*?)CERTIFICATES_JSON_END -->/
    );

    const parsedProjects = projectsMatch
      ? JSON.parse(projectsMatch[1].trim())
      : null;
    const parsedCerts = certsMatch ? JSON.parse(certsMatch[1].trim()) : null;

    if (!Array.isArray(parsedProjects) || parsedProjects.length === 0) {
      throw new Error('Remote PROJECTS_JSON block missing or empty');
    }

    const projects = normalizeProjects(parsedProjects);
    const certificates =
      Array.isArray(parsedCerts) && parsedCerts.length > 0
        ? parsedCerts
        : fallbackData.certificates;

    writeCache(projects, certificates);

    return {
      projects,
      certificates,
      source: 'live',
    };
  } finally {
    clearTimeout(timeoutId);
    if (signal) {
      signal.removeEventListener('abort', forwardAbort);
    }
  }
};
