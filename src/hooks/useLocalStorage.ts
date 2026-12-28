import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';

/** useState that is saved to Local Storage. */
export function useLocalStorage<T>(
  key: string,
  initial: T,
  isValid: (value: unknown) => value is T,
): [T, Dispatch<SetStateAction<T>>] {
  // The function form runs only on the first render.
  const [value, setValue] = useState<T>(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? 'null');
      return isValid(saved) ? saved : initial;
    } catch {
      return initial; // unreadable data must not crash the app
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      console.warn('TaskFlow could not save to Local Storage.');
    }
  }, [key, value]);

  return [value, setValue];
}
