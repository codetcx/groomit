'use client'

import { useEffect, useRef, useState } from "react";

const STROKE_DASH = 1915;
const ANIMATION_DURATION = 2000;
const PAUSE_DURATION = 2000;

type Phase = 'draw' | 'clean' | 'pause' | 'reset';

export default function Hero() {
    const [value, setValue] = useState<number>(STROKE_DASH);
    const startValueRef = useRef<number>(STROKE_DASH);
    const endValueRef = useRef<number>(0);
    const timeRef = useRef<number>(0);
    const rafRef = useRef<number | null>(null);
    const phaseRef = useRef<Phase>('draw');

    useEffect(() => {
        const animate = (timestamp: number) => {
            if (!timeRef.current) {
                timeRef.current = timestamp;
            }

            const elapsed = timestamp - timeRef.current;
            const phase = phaseRef.current;
            if (phase == 'draw' || phase === 'clean') {
                const progress = Math.min(elapsed / ANIMATION_DURATION, 1);
                const current = startValueRef.current + (endValueRef.current - startValueRef.current) * progress;
                setValue(current);

                if (progress >= 1) {
                    phaseRef.current = phase === 'draw' ? 'pause' : 'reset';
                    timeRef.current = 0;
                }
            } else if (elapsed >= PAUSE_DURATION) {
                if (phase === 'pause') {
                    phaseRef.current = 'clean';
                    startValueRef.current = 0;
                    endValueRef.current = -1 * STROKE_DASH;
                    timeRef.current = 0;
                } else {
                    phaseRef.current = 'draw';
                    startValueRef.current = STROKE_DASH;
                    endValueRef.current = 0;
                    setValue(STROKE_DASH);
                    timeRef.current = 0;
                }
            }

            rafRef.current = requestAnimationFrame(animate);
        }

        rafRef.current = requestAnimationFrame(animate);

        return () => {
            if (rafRef.current !== null) {
                cancelAnimationFrame(rafRef.current);
            }
        }
    }, []);

    return (
        <div className="relative mx-auto md:absolute md:bottom-0 md:right-12 xl:right-1/2 xl:translate-x-1/2">
            <svg viewBox="0 0 557 746" className="w-[105%] aspect-[0.746] bottom-0 left-1/2 -translate-x-1/2 absolute"><path d="M 11.161 742 C 5.168 700.778 -1.225 618.834 21.149 596.805 C 49.118 569.268 -8.817 545.736 1.172 504.681 C 11.161 463.625 61.104 387.022 77.086 377.51 C 93.068 367.997 90.072 258.85 50.616 211.787 C 11.161 164.723 36.133 129.176 64.101 115.657 C 92.069 102.139 115.543 31.044 157.495 14.521 C 199.448 -2.001 308.825 -5.005 345.283 8.513 C 381.742 22.032 413.706 13.52 489.121 74.602 C 564.536 135.684 547.055 156.212 522.583 187.754 C 498.111 219.297 459.155 259.351 481.629 309.919 C 504.104 360.487 537.566 415.561 538.066 446.603 C 538.565 477.644 537.566 526.21 522.583 546.237 C 507.6 566.264 524.081 576.277 538.066 607.319 C 552.05 638.361 560.041 720.471 544.558 742" fill="transparent" stroke="var(--primary)" strokeDasharray="1915 1915" strokeLinecap="butt" strokeLinejoin="miter" strokeMiterlimit="10" strokeWidth="3" transform="translate(2 2)" strokeDashoffset={value}></path></svg>
            <img
                src="/images/hero.avif"
                className="w-full md:w-80 xl:w-132 aspect-[0.73] mx-auto block"
            />
        </div>
    );
}