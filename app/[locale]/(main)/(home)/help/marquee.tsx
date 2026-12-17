'use client'

import { motion } from "motion/react";

export default function Marquee() {
    return (
        <div className="uppercase text-6xl md:text-8xl font-momo pb-4 overflow-hidden whitespace-nowrap w-full">
            <motion.div
                className="flex gap-5 min-w-max"
                animate={{x: ['0%', '-50%']}}
                transition={{
                    repeat: Infinity,
                    repeatType: 'loop',
                    duration: 30,
                    ease: 'linear'
                }}
            >
                <span>
                    <span className="text-transfont">Pet</span> <span className="text-primary">Grooming</span> Appointment
                </span>
                <span>
                    <span className="text-transfont">Pet</span> <span className="text-primary">Grooming</span> Appointment
                </span>
            </motion.div>
        </div>
    );
}