import { useEffect } from 'react';

export function useEventListener(eventName: string, handler: any, element = window): void {
  useEffect(() => {
    const isSupported = element && element.addEventListener;
    if (!isSupported) return;

    element.addEventListener(eventName, handler);

    return () => {
      element.removeEventListener(eventName, handler);
    };
  }, [eventName, element, handler]);
}