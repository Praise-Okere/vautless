"use client";
import { motion } from "framer-motion";
import { Shield, Lock, Eye, CheckCircle, Code } from "lucide-react";

export default function SecurityPage() {
    const cards = [
        {
            title: "Trustless",
            icon: <Shield className="w-10 h-10 text-[#F7931A]" />,
            sentence: "No central authority or trusted intermediary is required for verification."
        },
        {
            title: "Non-Custodial",
            icon: <Lock className="w-10 h-10 text-[#00D4FF]" />,
            sentence: "Your private keys and Bitcoin never leave your own wallet throughout the process."
        },
        {
            title: "Zero-Knowledge",
            icon: <Eye className="w-10 h-10 text-white" />,
            sentence: "Prove your creditworthiness without ever revealing your actual balance or BTC address."
        },
        {
            title: "Immutable",
            icon: <CheckCircle className="w-10 h-10 text-green-500" />,
            sentence: "The verification record is permanent and tamper-proof on the Starknet network."
        },
        {
            title: "Open Source",
            icon: <Code className="w-10 h-10 text-[#333]" />,
            sentence: "Completely transparent source code allowing anyone to verify the logic on-chain."
        }
    ];

    return (
        <main className="min-h-screen bg-[#080808] pt-32 pb-20 px-6">
            <div className="max-w-7xl mx-auto flex flex-col items-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-7xl md:text-9xl font-bebas text-white mb-6 uppercase tracking-tight"
                >
                    Security <span className="text-[#00D4FF]">First</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-500 font-mono text-center max-w-2xl mb-24"
                >
                    The Vaultless protocol is designed with a singular focus: protecting your privacy and security.
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-5xl">
                    {cards.map((card, index) => (
                        <motion.div
                            key={card.title}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 * index }}
                            className="bg-[#0c0c0c] border border-[#1a1a1a] p-10 rounded-[40px] flex flex-col items-center text-center group transition-all hover:bg-[#111] hover:border-[#00D4FF]/20"
                        >
                            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-8 group-hover:rotate-12 transition-transform">
                                {card.icon}
                            </div>
                            <h3 className="text-4xl font-bebas text-white mb-6 tracking-wide">{card.title}</h3>
                            <p className="text-gray-400 font-mono text-sm leading-relaxed max-w-[200px]">
                                {card.sentence}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
}
