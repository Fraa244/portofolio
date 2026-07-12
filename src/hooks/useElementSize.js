import { useCallback, useRef, useState } from 'react';

// Hook kecil buat gantiin fungsi "react-virtualized-auto-sizer" yang lama.
// Pakai CALLBACK REF (bukan useRef+useEffect biasa), soalnya elemen yang
// mau diukur ini munculnya belakangan (pas modal dibuka) -- kalau pakai
// useEffect biasa (jalan cuma sekali pas mount), ResizeObserver-nya keburu
// nyoba pasang duluan sebelum elemennya ada, terus gak pernah nyoba lagi.
// Callback ref dipanggil ulang oleh React setiap kali elemennya
// muncul/hilang dari DOM, jadi selalu ke-detect kapan pun itu terjadi.
export default function useElementSize() {
  const observerRef = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  const ref = useCallback((node) => {
    // Lepas observer lama dulu (elemen sebelumnya udah gak dipakai)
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
      // Elemennya baru aja dilepas dari DOM (mis. modal ditutup)
      setSize({ width: 0, height: 0 });
    }
  }, []);

  return [ref, size];
}
