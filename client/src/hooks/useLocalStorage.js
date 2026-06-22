// Lightweight useLocalStorage hook for flexible state persistence
import { useState, useEffect } from 'react';

export default function useLocalStorage(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const s = localStorage.getItem(key);
      return s ? JSON.parse(s) : (typeof initialValue === 'function' ? initialValue() : initialValue);
    } catch (e) {
      console.warn('useLocalStorage read failed', e);
      return typeof initialValue === 'function' ? initialValue() : initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (e) {
      console.warn('useLocalStorage write failed', e);
    }
  }, [key, state]);

  return [state, setState];
}