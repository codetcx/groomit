'use client'

import { useRef } from "react";
import { useScroll, useTransform, easeIn, motion } from "motion/react";
import SectionTitle from "../section-title";

const Steps: { title: string; desc: string; icon: string; }[] = [
    { 
        title: 'Book Appointment', 
        icon: 'pc.svg', 
        desc: 'Schedule your pet’s appointment quickly and easily with our friendly support team. Choose a convenient.' 
    },
    {
        title: 'Choose Service',
        icon: '24hrs.svg',
        desc: 'Select the service that best fits your pet’s needs from our wide range of care options. Whether it’s grooming.'
    },
    {
        title: 'Get Care',
        icon: 'care.svg',
        desc: 'Once you complete your booking and select the right service, our professional team takes over to provide.'
    }
]

export default function Booking() {
    const containerRef = useRef<HTMLDivElement | null>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start center', 'end end']
    });
    
    const height = useTransform(scrollYProgress, [0, 1], ['0%', '50%'], { ease: easeIn });

    return (
        <section ref={containerRef} className="bg-shadow py-24 md:py-32 xl:py-40 relative">
            <div className="flex flex-col md:flex-row items-center justify-between page gap-10">
                <div className="md:w-5/12 relative">
                    <motion.div className="bg-primary absolute h-40 bottom-0 w-full rounded-xl"
                        style={{ height: height }}
                    />
                    <img
                        src="/images/doctor.avif"
                        className="w-4/5 h-auto block mx-auto relative z-10"
                    />
                </div>
                <div className="flex-1 w-full md:max-w-180 overflow-hidden">
                    <SectionTitle
                        title="Steps To Better Pet Wellness"
                        subTitle="Book appointment"
                        className="text-left px-0"
                    />
                    <ul className="pt-10 flex flex-col gap-6">
                        { Steps.map((x, idx) => <motion.li
                            key={idx}
                            className="flex items-center gap-5"
                            initial={{ opacity: 0, x: 100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{amount: 0.3}}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="flex items-center justify-center bg-background size-20 rounded-full shrink-0">
                                <img src={`/images/${x.icon}`} />
                            </div>
                            <div>
                                <h3 className="font-momo uppercase text-lg pb-1">
                                    { x.title }
                                </h3>
                                <p className="text-light">{x.desc}</p>
                            </div>
                        </motion.li>)}
                    </ul>
                </div>
            </div>
        </section>
    );
}