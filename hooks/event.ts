import { useEffect, useRef } from "react";

export function useEventListener<K extends keyof WindowEventMap>(
    type: K | undefined,
    fn: (evt: WindowEventMap[K]) => void,
    options?: AddEventListenerOptions
) {
    const latest = useRef(fn);
    latest.current = fn;

    useEffect(() => {
        const wrapper = (evt: WindowEventMap[K]) => {
            latest.current(evt);
        }

        if (type) {
            window.addEventListener(type, wrapper, options);
        }

        return () => {
            if (type) {
                window.removeEventListener(type, wrapper);
            }
        }
    }, [type]);
}