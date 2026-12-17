'use client'

import SectionTitle from "../section-title";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";

export default function Service() {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [width, setWidth] = useState<number>(0);
    const [isAligned, setIsAligned] = useState<boolean>(false);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'start start']
    });

    useMotionValueEvent(scrollYProgress, 'change', (latest) => {
        if (latest >= 1 && !isAligned) {
            setIsAligned(true);
        } else if (latest < 1 && isAligned) {
            setIsAligned(false);
        }
    })

    useEffect(() => {
        const handleResize = () => {
            setWidth(window.innerWidth);
        }

        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <section ref={containerRef} className="bg-shadow pt-20 xl:pt-40 pb-48 sm:pb-60 relative">
            <SectionTitle
                title="We built the pet care NYC actually deserved."
                subTitle="Our service"
            />
            <div className="page flex flex-col sm:grid sm:grid-cols-2 lg:flex lg:flex-row lg:items-center lg:justify-center py-14 lg:py-20 gap-6 overflow-hidden">
                <div className="relative lg:flex-1 z-10">
                    <motion.div
                        className="bg-background lg:absolute lg:w-[120%] lg:min-w-80 lg:h-80 lg:left-0 rounded-xl lg:rounded-2xl lg:top-1/2 lg:-translate-y-1/2 p-8"
                        initial={{ rotate: width > 1024 ? 15 : 0 }}
                        animate={{ rotate: isAligned || width <= 1024 ? 0 : 15 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                        A
                    </motion.div>
                </div>
                <div className="shrink-0 w-full lg:w-[53%] rounded-xl lg:rounded-2xl overflow-hidden relative aspect-3/2 col-span-full row-1">
                    <img src="/images/service-image.avif"
                        className="absolute size-full object-cover"
                    />
                </div>
                <div className="relative lg:flex-1 z-10">
                    <motion.div
                        className="bg-foreground text-background lg:absolute lg:w-[120%] lg:min-w-80 lg:h-80 lg:right-0 rounded-xl lg:rounded-2xl lg:top-1/2 lg:-translate-y-1/2 p-8"
                        initial={{ rotate: width > 1024 ? -15 : 0 }}
                        animate={{ rotate: isAligned || width <= 1024 ? 0 : -15 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                        B
                    </motion.div>
                </div>
            </div>
            <img
                src="/images/dog.avif"
                className="absolute -bottom-12 w-60 sm:-bottom-17 sm:w-80 left-1/2 -translate-x-1/2"
            />
        </section>
    );
}