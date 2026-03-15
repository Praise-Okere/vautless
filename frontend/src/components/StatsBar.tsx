"use client";
import { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

function Counter({ from, to, symbol = "", suffix = "", decimal = false }: { from: number; to: number; symbol?: string; suffix?: string; decimal?: boolean }) {
    const [count, setCount] = useState(from);
    const nodeRef = useRef(null);
    const isInView = useInView(nodeRef, { once: true, margin: "-50px" });

    useEffect(() => {
        if (isInView) {
            let startTimestamp: number | null = null;
            const duration = 2000; // ms

            const step = (timestamp: number) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);

                // Easing function: easeOutQuart
                const easeProgress = 1 - Math.pow(1 - progress, 4);

                setCount(Math.floor(easeProgress * (to - from) + from));

                if (progress < 1) {
                    window.requestAnimationFrame(step);
                } else {
                    setCount(to);
                }
            };

            window.requestAnimationFrame(step);
        }
    }, [isInView, from, to]);

    const displayCount = decimal ? count.toFixed(1) : count.toLocaleString();

    return (
        <span ref={nodeRef} className="tabular-nums font-bebas tracking-wide">
            {symbol}{displayCount}{suffix}
        </span>
    );
}

export default function StatsBar() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 px-6 border-y border-[#1a1a1a] bg-[#050505]/50 backdrop-blur-sm relative z-10 w-full max-w-6xl mx-auto rounded-3xl">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex flex-col items-center justify-center text-center gap-2 group"
            >
                <span className="text-gray-500 font-mono text-sm uppercase tracking-widest group-hover:text-[#F7931A] transition-colors">Proofs Generated</span>
                <div className="text-5xl md:text-6xl text-white">
                    <Counter from={0} to={1420} suffix="+" />
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex flex-col items-center justify-center text-center gap-2 group border-t md:border-t-0 md:border-x border-[#1a1a1a] pt-8 md:pt-0"
            >
                <span className="text-gray-500 font-mono text-sm uppercase tracking-widest group-hover:text-[#00D4FF] transition-colors">Data Exposed</span>
                <div className="text-5xl md:text-6xl text-[#00D4FF]">
                    <Counter from={100} to={0} symbol="$" />
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex flex-col items-center justify-center text-center gap-2 group pt-8 md:pt-0 border-t md:border-t-0 border-[#1a1a1a]"
            >
                <span className="text-gray-500 font-mono text-sm uppercase tracking-widest group-hover:text-[#F7931A] transition-colors">On-Chain Verifiable</span>
                <div className="text-5xl md:text-6xl text-[#F7931A]">
                    <Counter from={0} to={100} suffix="%" />
                </div>
            </motion.div>
        </div>
    );
}
