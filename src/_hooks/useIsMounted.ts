"use client";
import { useState, useEffect } from "react";

/**
 * 컴포넌트가 마운트되었는지 여부를 반환하는 훅
 *
 * @returns {boolean} 컴포넌트가 마운트되면 `true`, 그렇지 않으면 `false`
 *
 * @example
 * const isMounted = useIsMounted();
 * if (isMounted) {
 *   // 클라이언트에서만 실행할 코드
 * }
 *
 * @description
 * - SSR 환경에서 안전하게 클라이언트 전용 로직을 실행할 때 사용합니다.
 * - 초기값은 `false`이며, `useEffect`에서 마운트 후 `true`로 변경됩니다.
 */
export const useIsMounted = (): boolean => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
};
