import { useCallback, useRef, useState } from 'react';
export default function useElementSize() {
  const observerRef = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  const ref = useCallback((node) => {
    if (observerRef.current) {
      observerRef.current.disconnect();
      observerRef.current = null;
    }

    if (node) {
      const observer = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (!entry) return;
        const { width, height } = entry.contentRect;
        setSize({ width, height });
      });
      observer.observe(node);
      observerRef.current = observer;
    } else {
      setSize({ width: 0, height: 0 });
    }
  }, []);

  return [ref, size];
}
