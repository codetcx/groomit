import { useEffect } from "react";

export function useScrollLocked(lock: boolean) {
    useEffect(() => {
        if (lock) {
            document.documentElement.style.overflow = 'hidden';

            return () => {
                document.documentElement.style.overflow = '';
            }
        }
    }, [lock]);
}