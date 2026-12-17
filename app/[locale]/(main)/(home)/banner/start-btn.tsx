'use client'

import SvgIcon from "@/components/svg-icon";
import { motion } from "motion/react";

export default function StartButton() {

    return (
        <motion.div className="cursor-pointer flex items-center w-fit"
            initial="rest"
            whileHover="hover"
        >
            <div className="size-14 bg-foreground rounded-xl text-primary-foreground flex items-center justify-center">
                <motion.span
                    variants={{
                        rest: { scale: 1, rotate: '0deg' },
                        hover: { scale: 0.8, rotate: '20deg' }
                    }}
                    transition={{ duration: 0.25, ease: 'linear' }}
                >
                    <SvgIcon name="icon-paw" className="size-6" />
                </motion.span>
            </div>
            <button
                className="bg-primary text-base font-semibold min-w-50 text-primary-foreground h-14 overflow-hidden px-5 rounded-xl cursor-pointer uppercase"
            >
                <motion.span
                    variants={{
                        rest: { y: 0 },
                        hover: { y: '-50%' }
                    }}
                    transition={{ duration: 0.25, ease: 'linear' }}
                    className="flex flex-col"
                >
                    <span className="h-14 leading-14">Start For Free</span>
                    <span className="h-14 leading-14">Start For Free</span>
                </motion.span>
            </button>
        </motion.div>
    );
}