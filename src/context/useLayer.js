import { createContext, useContext, useEffect, useRef } from 'react';

export const LayerContext = createContext(null);

export function useLayer() {
  const ctx = useContext(LayerContext);
  if (!ctx) throw new Error('useLayer must be used within LayerProvider');
  return ctx;
}

export function useLayerEnter(layerId, animateFn) {
  const { activeSection } = useLayer();
  const cleanupRef = useRef(null);

  useEffect(() => {
    if (activeSection === layerId) {
      cleanupRef.current?.();
      cleanupRef.current = animateFn?.() || null;
    }
    return () => cleanupRef.current?.();
  }, [activeSection, layerId, animateFn]);
}

