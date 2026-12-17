'use client'

import { cn } from "@/lib/utils";
import { useEventListener } from "@/hooks/event";
import { createContext, useCallback, useContext, useEffect, useState } from "react"
import { useScrollLocked } from "@/hooks/scroll-locked";

interface State {
    visible: boolean;
    fixed: boolean;
    toggle: () => void;
    close: () => void;
}

const MenuContext = createContext<State | undefined>(undefined);

const triggerY = 400;

export const MenuProvider = ({ children }: { children: React.ReactNode }) => {
    const [visible, setVisible] = useState<boolean>(false);
    const [fixed, setFixed] = useState<boolean>(false);

    const toggle = useCallback(() => setVisible(prev => !prev), []);

    const close = useCallback(() => setVisible(false), []);

    const handleResize = useCallback(() => {
        const width = window.innerWidth;
        if (width >= 768) {
            setVisible(false);
        }
    }, []);

    useScrollLocked(visible);

    useEffect(() => {
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, [handleResize]);

    useEventListener('scroll', () => {
        const scrollY = document.documentElement.scrollTop || document.body.scrollTop;
        if (!fixed && scrollY > triggerY) {
            setFixed(true);
        } else if (fixed && scrollY <= triggerY) {
            setFixed(false);
        }
    });

    return (
        <MenuContext.Provider value={{ visible, fixed, toggle, close }}>
            <header className={cn("w-full top-0 z-40 bg-background", fixed ? 'fixed' : 'absolute')}>
                { children }
            </header>
        </MenuContext.Provider>
    );
}

export const useMenuContext = () => {
    const context = useContext(MenuContext);
    if (!context) {
        throw new Error("useMenuContext must be used within MenuProvider");
    }

    return context;
}