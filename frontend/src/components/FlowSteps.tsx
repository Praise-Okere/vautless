"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Shield, CircleDollarSign } from "lucide-react";

export default function FlowSteps() {
    const steps = [
        {
            title: "Connect BTC Wallet",
            description: "Sign a message to verify ownership of your Bitcoin address without sending any funds.",
            icon: <CheckCircle2 className="w-8 h-8 text-[#00D4FF]" />,
        },
        {
            title: "Set Threshold",
            description: "Choose the minimum BTC balance you want to prove holding (e.g., 0.1 BTC to 10 BTC).",
            icon: <CircleDollarSign className="w-8 h-8 text-[#F7931A]" />,
        },
        {
            title: "Receive Proof",
            description: "Generate a ZK proof via Garaga & Herodotus, verified on Starknet Sepolia.",
            icon: <Shield className="w-8 h-8 text-[#00D4FF]" />,
        },
    ];

    return (
        <div className="flex flex-col gap-12 border-l-2 border-[#1a1a1a] pl-8 relative">
            {steps.map((step, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="relative group"
                >
                    {/* Timeline Node */}
                    <div className="absolute -left-[45px] top-1/2 -mt-3 w-6 h-6 rounded-full bg-background border-4 border-[#1a1a1a] group-hover:border-[#F7931A] transition-colors duration-300 shadow-[0_0_15px_rgba(247,147,26,0)] group-hover:shadow-[0_0_15px_rgba(247,147,26,0.5)] z-10" />

                    <div className="bg-[#111] border border-[#222] p-8 rounded-2xl hover:border-[#333] transition-all overflow-hidden relative">
                        {/* Liquid effect background on hover */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#00D4FF]/5 to-[#F7931A]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="flex items-start gap-6 relative z-10">
                            <div className="p-4 bg-background/50 rounded-xl border border-[#222]">
                                {step.icon}
                            </div>
                            <div className="flex flex-col gap-2 flex-1">
                                <h3 className="text-3xl font-bebas tracking-wide text-white group-hover:text-[#F7931A] transition-colors">
                                    0{index + 1} / {step.title}
                                </h3>
                                <p className="text-gray-400 font-mono text-sm leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
