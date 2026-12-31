import { useCallback, useEffect, useRef, useState } from "react";

function resolveInitial(initialValue) {
  return typeof initialValue === "function" ? initialValue() : initialValue;
}

function readStoredValue(key, fallback, validate) {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) {
      return fallback;
    }

    const parsed = JSON.parse(raw);
    if (validate && !validate(parsed)) {
      return fallback;
    }

    return parsed;
  } catch {
    return fallback;
  }
}

export function useLocalStorage(key, initialValue, { validate } = {}) {
  const initialRef = useRef(initialValue);
  const validateRef = useRef(validate);
  const pendingWriteRef = useRef(false);

  useEffect(() => {
    initialRef.current = initialValue;
    validateRef.current = validate;
  });

  const [value, setValue] = useState(() =>
    readStoredValue(key, resolveInitial(initialValue), validate),
  );

  // Persist only explicit local updates so missing storage keeps falling back
  // to live defaults (e.g., OS prefers-color-scheme) until the user chooses.
  useEffect(() => {
    if (!pendingWriteRef.current) {
      return;
    }

    pendingWriteRef.current = false;

    if (typeof window === "undefined") {
      return;
    }

    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage may be full or restricted; keep in-memory state working.
    }
  }, [key, value]);

  const setStoredValue = useCallback((nextOrUpdater) => {
    setValue((prev) => {
      const nextValue =
        typeof nextOrUpdater === "function"
          ? nextOrUpdater(prev)
          : nextOrUpdater;

      if (validateRef.current && !validateRef.current(nextValue)) {
        return prev;
      }

      if (Object.is(prev, nextValue)) {
        return prev;
      }

      pendingWriteRef.current = true;
      return nextValue;
    });
  }, []);

  const removeStoredValue = useCallback(() => {
    pendingWriteRef.current = false;
    setValue(resolveInitial(initialRef.current));

    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(key);
      } catch {
        // Ignore removal errors when storage access is unavailable.
      }
    }
  }, [key]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    function handleStorage(event) {
      if (event.key !== key && event.key !== null) {
        return;
      }

      pendingWriteRef.current = false;
      const fallback = resolveInitial(initialRef.current);

      if (event.key === null || event.newValue === null) {
        setValue(fallback);
        return;
      }

      try {
        const parsed = JSON.parse(event.newValue);
        if (validateRef.current && !validateRef.current(parsed)) {
          setValue(fallback);
          return;
        }
        setValue(parsed);
      } catch {
        setValue(fallback);
      }
    }

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [key]);

  return [value, setStoredValue, removeStoredValue];
}
