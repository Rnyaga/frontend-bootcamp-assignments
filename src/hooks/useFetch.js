import { useEffect, useState } from 'react';

// Fetches JSON from `url`. Pass null to skip. Cancels stale requests.
export default function useFetch(url) {
  const [state, setState] = useState({ data: null, loading: Boolean(url), error: null });

  useEffect(() => {
    if (!url) {
      setState({ data: null, loading: false, error: null });
      return;
    }
    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));

    (async () => {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`Request failed (${response.status})`);
        const data = await response.json();
        setState({ data, loading: false, error: null });
      } catch (err) {
        if (err.name === 'AbortError') return;
        setState({ data: null, loading: false, error: err.message });
      }
    })();

    return () => controller.abort();
  }, [url]);

  return state;
}
