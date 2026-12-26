import { useEffect, useState } from 'react';

export function useMediaQuery(query) {
  const getMatch = () => typeof window !== 'undefined' && window.matchMedia(query).matches;
  const [matches, setMatches] = useState(getMatch);
  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    onChange();
    media.addEventListener ? media.addEventListener('change', onChange) : media.addListener(onChange);
    return () => { media.removeEventListener ? media.removeEventListener('change', onChange) : media.removeListener(onChange); };
  }, [query]);
  return matches;
}

export function useIsMobile() { return useMediaQuery('(max-width: 899px)'); }
