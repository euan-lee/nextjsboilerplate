"use client";

import { useState } from "react";

/**
 * React 상태와 LocalStorage를 동기화하는 커스텀 훅
 *
 * @template T - 저장할 값의 타입
 * @param {string} key - LocalStorage에 저장될 키
 * @param {T} initialValue - 초기값
 * @returns {[T, (value: T | ((val: T) => T)) => void]}
 *   - storedValue: 현재 상태 값
 *   - setValue: 상태 및 LocalStorage를 업데이트하는 함수
 *
 * @example
 * const [name, setName] = useLocalStorage<string>('name', '홍길동');
 * setName('김철수'); // 상태와 LocalStorage 모두 업데이트
 */
export const useLocalStorage = <T>(key: string, initialValue: T) => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue] as const;
};
