'use client'

import { useEffect, useState } from "react"

export default function ClientOnly({ children, holder }: {
    holder?: React.ReactNode;
    children: React.ReactNode;
}) {
    const [mounted, setMounted] = useState<boolean>(false);

    useEffect(() => setMounted(true), []);

    if (!mounted) {
        return holder || null;
    }

    return <>{children}</>
}