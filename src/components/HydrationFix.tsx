'use client';

import { useEffect, useState } from 'react';

export default function HydrationFix() {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    // Marcar que la hidratación está completa
    setIsHydrated(true);
    
    // Forzar un re-render para sincronizar el estado
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // No renderizar nada hasta que la hidratación esté completa
  if (!isHydrated) {
    return null;
  }

  return null;
}
