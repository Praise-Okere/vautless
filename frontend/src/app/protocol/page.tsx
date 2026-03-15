"use client";
import { motion } from "framer-motion";
import { Database, Search, ShieldCheck } from "lucide-react";

export default function ProtocolPage() {
    const steps = [
        {
            title: "Fetch",
            icon: <Search className="w-8 h-8 text-[#00D4FF]" />,
            description: "Herodotus fetches BTC balance trustlessly using storage proofs from the Bitcoin network.",
            details: ["BTC State Root", "Balance Inquiry", "Trustless Fetch"]
        },
        {
            title: "Prove",
            icon: <Database className="w-8 h-8 text-[#F7931A]" />,
            description: "Garaga + Cairo generates a ZK-STARK proof that your balance meets the credit threshold.",
            details: ["Cairo Verification", "ZK-STARK Generation", "Garaga Integration"]
        },
        {
            title: "Verify",
            icon: <ShieldCheck className="w-8 h-8 text-green-500" />,
            description: "The proof hash is stored on Starknet, providing a permanent, verifiable record without revealing your address.",
            details: ["On-Chain Proof", "Immutable Record", "Starknet Sepolia"]
        }
    ];

    return (
        <main className="min-h-screen bg-[#080808] pt-32 pb-20 px-6">
            <div className="max-w-7xl mx-auto flex flex-col items-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-7xl md:text-9xl font-bebas text-white mb-6"
                >
                    Protocol <span className="text-[#F7931A]">Architecture</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-500 font-mono text-center max-w-2xl mb-24"
                >
                    A 3-step trustless flow for verifying Bitcoin creditworthiness on-chain using zero-knowledge proofs.
                </motion.p>

                {/* Flow Diagram */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative w-full">
                    {/* Connecting Lines (Desktop) */}
                    <div className="hidden md:block absolute top-[60px] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-[#00D4FF]/20 via-[#F7931A]/20 to-green-500/20 z-0" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={step.title}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 * index }}
                            className="bg-[#0c0c0c] border border-[#1a1a1a] p-10 rounded-2xl relative z-10 group hover:border-[#F7931A]/30 transition-all"
                        >
                            <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                                {step.icon}
                            </div>
                            <h3 className="text-4xl font-bebas text-white mb-4 uppercase tracking-wider">{step.title}</h3>
                            <p className="text-gray-500 font-mono text-sm leading-relaxed mb-8">
                                {step.description}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {step.details.map((detail) => (
                                    <span key={detail} className="text-[10px] font-mono text-[#F7931A] px-2 py-1 bg-[#F7931A]/5 rounded border border-[#F7931A]/10 uppercase tracking-widest">
                                        {detail}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
}
