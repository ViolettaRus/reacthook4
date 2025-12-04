import { useState } from 'react';
import { useWindowEvent } from './useWindowEvent';

function getViewportSize() {
  if (typeof window === 'undefined') {
    return { width: 0, height: 0 };
  }
  return {
    width: window.innerWidth,
    height: window.innerHeight,
  };
}

export function useViewportSize() {
  const [size, setSize] = useState(() => getViewportSize());

  useWindowEvent('resize', () => {
    setSize(getViewportSize());
  });

  return size;
}

