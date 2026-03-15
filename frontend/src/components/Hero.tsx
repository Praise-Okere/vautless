"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
    return (
        <div className="relative flex flex-col items-center text-center justify-center min-h-[50vh] mt-24">
            {/* Animated particle grid background */}
            <div className="absolute inset-0 z-0 overflow-hidden opacity-20 flex justify-center items-center pointer-events-none">
                <div className="w-[200vw] h-[200vh] border border-[#F7931A]/10 grid grid-cols-[repeat(40,minmax(0,1fr))] grid-rows-[repeat(40,minmax(0,1fr))] [mask-image:radial-gradient(ellipse_at_center,white,transparent_70%)]">
                    {Array.from({ length: 400 }).map((_, i) => (
                        <motion.div
                            key={i}
                            className="border-[0.5px] border-[#F7931A]/20"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 0.5, 0] }}
                            transition={{
                                duration: 3 + Math.random() * 5,
                                repeat: Infinity,
                                delay: Math.random() * 5,
                            }}
                        />
                    ))}
                </div>
            </div>

            <div className="relative z-10 w-full max-w-5xl flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#00D4FF]/30 bg-[#00D4FF]/5 backdrop-blur-sm mb-12"
                >
                    <span className="text-[#00D4FF] text-[10px] uppercase tracking-[0.3em] font-mono">Zero-Knowledge Bitcoin Verification</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-[120px] md:text-[160px] lg:text-[180px] font-bebas tracking-tight leading-[0.85] mb-8 select-none"
                >
                    <span className="text-white block drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">PROVE IT.</span>
                    <span className="bg-gradient-to-b from-[#F7931A] via-[#E87E04] to-[#B35900] bg-clip-text text-transparent block drop-shadow-[0_0_50px_rgba(232,126,4,0.3)]">
                        HIDE EVERYTHING.
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="text-lg md:text-xl text-gray-500 max-w-2xl font-mono leading-relaxed mb-16 px-4"
                >
                    Verify your Bitcoin holdings without revealing your address, balance, or transaction history.
                    The first trustless ZK-Proof protocol for the orange coin.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="flex flex-col sm:flex-row gap-6 mt-4"
                >
                    <Link href="/vault">
                        <button className="px-10 py-4 border border-[#F7931A] text-[#F7931A] font-bebas text-2xl tracking-widest uppercase rounded-sm hover:bg-[#F7931A] hover:text-black transition-all shadow-[0_0_20px_rgba(247,147,26,0.1)]">
                            Launch Vault
                        </button>
                    </Link>
                    <Link href="/whitepaper">
                        <button className="px-10 py-4 border border-[#333] text-gray-400 font-bebas text-2xl tracking-widest uppercase rounded-sm hover:border-white hover:text-white transition-all bg-white/5 backdrop-blur-sm">
                            Read Whitepaper
                        </button>
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}
