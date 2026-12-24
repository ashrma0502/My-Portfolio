import { useEffect, useState } from 'react';
import { fetchGithubData, getFallbackData } from '../lib/github';

export const useGithubReadme = () => {
  // Start with the bundled snapshot so the page renders immediately with real content.
  const [state, setState] = useState(() => ({
    ...getFallbackData(),
    syncing: true,
    error: null,
  }));

  useEffect(() => {
    const controller = new AbortController();
    let mounted = true;

    const syncRemote = async () => {
      try {
        const result = await fetchGithubData({ signal: controller.signal });
        if (mounted) {
          setState({
            projects: result.projects,
            certificates: result.certificates,
            source: result.source,
            syncing: false,
            error: null,
          });
        }
      } catch (err) {
        if (!mounted || err?.name === 'AbortError') return;
        // Keep the bundled snapshot visible and surface a soft error state.
        setState((prev) => ({
          ...prev,
          source: 'fallback',
          syncing: false,
          error: err instanceof Error ? err.message : 'Unable to sync live data',
        }));
      }
    };

    syncRemote();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

  return state;
};
