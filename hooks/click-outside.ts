import { useEffect, useRef } from "react";

export function useClickOutside<T extends HTMLElement = any>(
    callback: () => void
) {
    const ref = useRef<T>(null);

    useEffect(() => {
        const listener = (event: Event) => {
            const { target } = event ?? {};
            if (ref.current && !ref.current.contains(target as Node)) {
                callback();
            }
        };

        document.addEventListener('click', listener);

        return () => {
            document.removeEventListener('click', listener);
        };
    }, [callback]);

    return ref;
}