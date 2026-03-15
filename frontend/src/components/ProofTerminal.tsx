"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, ShieldCheck, HardDrive, KeyRound } from "lucide-react";

// Helper component for hex scramble text effect
const ScrambleText = ({ text, duration = 1000 }: { text: string; duration?: number }) => {
    const [displayText, setDisplayText] = useState("");
    const chars = "0123456789ABCDEF!@#$%^&*";

    useEffect(() => {
        let iteration = 0;
        const interval = setInterval(() => {
            setDisplayText(
                text.split("")
                    .map((char, index) => {
                        if (index < iteration) {
                            return text[index];
                        }
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join("")
            );

            if (iteration >= text.length) {
                clearInterval(interval);
            }
            iteration += text.length / (duration / 30);
        }, 30);
        return () => clearInterval(interval);
    }, [text, duration]);

    return <>{displayText}</>;
};

export default function ProofTerminal() {
    const [threshold, setThreshold] = useState<number>(1.5);
    const [isGenerating, setIsGenerating] = useState(false);
    const [proofData, setProofData] = useState<any>(null);
    const [terminalText, setTerminalText] = useState<string[]>([]);
    const [showResult, setShowResult] = useState(false);

    const logs = [
        "Connecting to Herodotus API...",
        "Fetching Bitcoin state root...",
        "Verifying Merkle inclusion proof...",
        "Generating ZK-STARK via Garaga...",
        "Proving balance >= threshold...",
        "Creating unrevealed digest...",
        "Submitting to Starknet Sepolia...",
    ];

    const handleGenerate = () => {
        setIsGenerating(true);
        setProofData(null);
        setTerminalText([]);
        setShowResult(false);

        let step = 0;
        const interval = setInterval(() => {
            if (step < logs.length) {
                setTerminalText((prev) => [...prev, `[${new Date().toISOString().split("T")[1].slice(0, 8)}] ${logs[step]}`]);
                step++;
            } else {
                clearInterval(interval);
                setTimeout(() => {
                    setIsGenerating(false);
                    setProofData({
                        hash: "0x3f8e9101239c82a2109b02a21",
                        network: "Starknet Sepolia",
                        address: "bc1q***...***9x4",
                        balance: "REDACTED",
                        timestamp: new Date().toLocaleString(),
                    });
                    setTimeout(() => setShowResult(true), 1500); // Allow time for scramble
                }, 800);
            }
        }, 500);
    };

    return (
        <div className="bg-[#050505] border border-[#1a1a1a] rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] relative">
            {/* Top Bar */}
            <div className="bg-[#111] px-4 py-3 border-b border-[#222] flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-400 font-mono text-xs tracking-wider">vaultless_core.exe</span>
                </div>
                <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50 animate-pulse" />
                </div>
            </div>

            <div className="p-8 flex flex-col gap-8 h-[550px] overflow-y-auto font-mono custom-scrollbar">
                {!isGenerating && !proofData ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-8 h-full justify-center">

                        <div className="flex flex-col gap-4">
                            <label className="text-[#00D4FF] text-sm uppercase tracking-widest font-semibold flex items-center gap-2">
                                <HardDrive className="w-4 h-4" /> Define BTC Threshold
                            </label>

                            <div className="flex items-center gap-6">
                                <input
                                    type="range"
                                    min="0.1"
                                    max="10"
                                    step="0.1"
                                    value={threshold}
                                    onChange={(e) => setThreshold(parseFloat(e.target.value))}
                                    className="w-full h-2 bg-[#222] rounded-lg appearance-none cursor-pointer accent-[#F7931A]"
                                />
                                <div className="min-w-[80px] text-right font-bebas text-4xl text-[#F7931A] tabular-nums">
                                    {threshold.toFixed(1)}
                                    <span className="text-sm font-mono text-gray-500 ml-1">BTC</span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleGenerate}
                            className="relative overflow-hidden group bg-[#F7931A] text-[#080808] font-bebas text-2xl tracking-wide py-4 px-8 rounded-xl transition-transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3 w-full"
                        >
                            <div className="absolute inset-0 w-0 bg-white/20 group-hover:w-full transition-all duration-300 ease-out" />
                            <KeyRound className="w-6 h-6 z-10" /> <span className="z-10 relative">Generate Zero-Knowledge Proof</span>
                        </button>
                        <p className="text-center text-xs text-gray-500 grid gap-1">
                            <span>Cost: ~0.0001 STRK</span>
                            <span>100% On-Chain Verification</span>
                        </p>
                    </motion.div>
                ) : isGenerating ? (
                    <div className="flex flex-col gap-2 relative">
                        <div className="absolute top-0 right-0 w-2 h-2 rounded-full bg-[#00D4FF] animate-ping" />
                        {terminalText.map((text, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="text-[#00D4FF] text-sm"
                            >
                                <ScrambleText text={text} duration={400} />
                            </motion.div>
                        ))}
                        <motion.div
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                            className="w-3 h-5 bg-[#F7931A] mt-2 inline-block"
                        />
                    </div>
                ) : (
                    <div className="relative">
                        {!showResult ? (
                            <div className="absolute inset-0 z-50 flex items-center justify-center">
                                <div className="text-[#F7931A] text-2xl break-all leading-tight font-mono opacity-80">
                                    <ScrambleText text="0x09F2B34C811D4E5FA7B0291932BC458293FA22B1E2C90A87B2C1A8B429A88F" duration={1200} />
                                </div>
                            </div>
                        ) : null}

                        <AnimatePresence>
                            {showResult && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="border border-[#00D4FF]/30 bg-[#00D4FF]/5 rounded-xl p-6 flex flex-col gap-6 relative overflow-hidden"
                                >
                                    <div className="absolute -right-10 -top-10 opacity-10 rotate-12 pointer-events-none">
                                        <ShieldCheck className="w-48 h-48 text-[#00D4FF]" />
                                    </div>

                                    <div className="flex items-center gap-3 border-b border-[#00D4FF]/20 pb-4">
                                        <ShieldCheck className="w-8 h-8 text-[#00D4FF]" />
                                        <h3 className="text-[#00D4FF] font-bebas text-3xl tracking-widest">Proof Verified</h3>
                                    </div>

                                    <div className="grid gap-4 text-sm relative z-10">
                                        <div className="flex justify-between border-b border-[#333] pb-2">
                                            <span className="text-gray-500">Address</span>
                                            <span className="text-white bg-[#111] px-2 rounded-md font-bold slashed-zero">
                                                <ScrambleText text={proofData.address} duration={600} />
                                            </span>
                                        </div>
                                        <div className="flex justify-between border-b border-[#333] pb-2 items-center">
                                            <span className="text-gray-500">Balance</span>
                                            <span className="text-[#F7931A] bg-[#111] px-3 py-0.5 rounded-md font-bold tracking-widest select-none border border-[#F7931A]/30 flex items-center relative overflow-hidden group">
                                                <span className="absolute inset-0 w-full h-full bg-[#F7931A]/10 group-hover:bg-transparent transition-colors z-0" />
                                                <span className="relative z-10 blur-[1px] group-hover:blur-none transition-all duration-300">
                                                    <ScrambleText text={proofData.balance} duration={800} />
                                                </span>
                                            </span>
                                        </div>
                                        <div className="flex justify-between border-b border-[#333] pb-2">
                                            <span className="text-gray-500">Threshold Met</span>
                                            <span className="text-[#00D4FF] bg-[#111] px-2 rounded-md font-bold uppercase">
                                                &gt;= {threshold.toFixed(1)} BTC
                                            </span>
                                        </div>
                                        <div className="flex justify-between border-b border-[#333] pb-2">
                                            <span className="text-gray-500">Network</span>
                                            <span className="text-white">
                                                <ScrambleText text={proofData.network} duration={1000} />
                                            </span>
                                        </div>
                                        <div className="flex justify-between border-b border-[#333] pb-2 flex-col sm:flex-row gap-2">
                                            <span className="text-gray-500 whitespace-nowrap">Tx Hash</span>
                                            <a href="#" className="text-[#00D4FF] hover:underline hover:text-white transition-colors truncate text-right">
                                                <ScrambleText text={proofData.hash} duration={1200} />
                                            </a>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setProofData(null)}
                                        className="mt-4 border border-[#333] hover:border-[#F7931A] text-gray-400 hover:text-[#F7931A] transition-colors py-2 rounded-lg text-sm uppercase tracking-widest"
                                    >
                                        Reset Terminal
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )}
            </div>
        </div>
    );
}
