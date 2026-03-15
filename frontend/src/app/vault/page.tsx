"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, ShieldCheck, HardDrive, KeyRound, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { useWallet } from "@/context/WalletContext";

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

export default function VaultPage() {
    const { address, isConnected, isConnecting, connectWallet } = useWallet();
    const [btcAddress, setBtcAddress] = useState("");
    const [threshold, setThreshold] = useState<number>(1.5);
    const [isGenerating, setIsGenerating] = useState(false);
    const [proofData, setProofData] = useState<any>(null);
    const [terminalText, setTerminalText] = useState<string[]>([]);
    const [showResult, setShowResult] = useState(false);

    useEffect(() => {
        console.log("VaultPage state - isConnected:", isConnected, "Address:", address);
    }, [isConnected, address]);

    const logs = [
        "Connecting to Herodotus API...",
        "Fetching Bitcoin state root...",
        "Verifying Merkle inclusion proof...",
        "Generating ZK-STARK via Garaga...",
        "Proving balance >= threshold...",
        "Creating unrevealed digest...",
        "Submitting to Starknet Sepolia...",
    ];

    const handleGenerate = async () => {
        if (!btcAddress) return;
        setIsGenerating(true);
        setProofData(null);
        setTerminalText([]);
        setShowResult(false);

        try {
            // Real API call to our backend service
            const response = await fetch("http://localhost:3001/api/generate-proof", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ btc_address: btcAddress, threshold }),
            });

            const data = await response.json();

            // Simulate terminal logs based on the API lifecycle
            let step = 0;
            const logInterval = setInterval(() => {
                if (step < logs.length) {
                    setTerminalText((prev) => [...prev, `[${new Date().toISOString().split("T")[1].slice(0, 8)}] ${logs[step]}`]);
                    step++;
                } else {
                    clearInterval(logInterval);

                    setIsGenerating(false);
                    setProofData({
                        hash: data.proof_hash,
                        network: "Starknet Sepolia",
                        address: `${btcAddress.slice(0, 6)}***...***${btcAddress.slice(-4)}`,
                        balance: "REDACTED",
                        timestamp: new Date(data.timestamp).toLocaleString(),
                        verified: data.verified
                    });
                    setTimeout(() => setShowResult(true), 1500);
                }
            }, 600);

        } catch (error) {
            console.error("Proof generation failed:", error);
            setTerminalText((prev) => [...prev, "ERROR: Connectivity lost with Prover Node."]);
            setIsGenerating(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#080808] pt-32 pb-20 px-6">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col gap-8"
                >
                    <div className="flex flex-col gap-2">
                        <h1 className="text-6xl font-bebas text-white uppercase tracking-tight">Launch <span className="text-[#F7931A]">Vault</span></h1>
                        <p className="text-gray-500 font-mono text-xs uppercase tracking-widest">Generate a zero-knowledge proof of your Bitcoin holdings.</p>
                    </div>

                    {!isConnected ? (
                        <div className="bg-[#0c0c0c] border border-[#1a1a1a] rounded-[40px] p-12 flex flex-col items-center text-center gap-8 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                            <div className="w-20 h-20 rounded-full bg-[#111] flex items-center justify-center border border-[#222]">
                                <AlertCircle className="w-10 h-10 text-gray-500" />
                            </div>
                            <h2 className="text-4xl font-bebas text-white">Wallet Connection Required</h2>
                            <p className="text-gray-500 font-mono text-sm max-w-sm">Connect your ArgentX wallet to interact with the Starknet protocol and sign transactions.</p>
                            <button
                                onClick={connectWallet}
                                disabled={isConnecting}
                                className="px-10 py-4 bg-[#F7931A] text-black font-bebas text-2xl uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-[0_0_30px_rgba(247,147,26,0.2)] disabled:opacity-50 flex items-center gap-3"
                            >
                                {isConnecting ? (
                                    <>
                                        <div className="w-5 h-5 rounded-full border-2 border-t-transparent border-black animate-spin" />
                                        Connecting...
                                    </>
                                ) : "Connect ArgentX"}
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-1 gap-12">
                            {/* Input Panel */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-[#0c0c0c] border border-[#1a1a1a] rounded-[40px] p-10 flex flex-col gap-10 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-8 opacity-5">
                                    <KeyRound className="w-32 h-32 text-[#F7931A]" />
                                </div>

                                <div className="flex flex-col gap-4">
                                    <label className="text-[#00D4FF] font-mono text-[10px] uppercase tracking-[0.3em]">Bitcoin Address</label>
                                    <input
                                        type="text"
                                        placeholder="Enter BTC Public Address (bc1q...)"
                                        value={btcAddress}
                                        onChange={(e) => setBtcAddress(e.target.value)}
                                        className="bg-[#050505] border border-[#222] p-5 rounded-2xl font-mono text-[#F7931A] text-xs focus:border-[#F7931A] focus:outline-none transition-all placeholder:text-gray-700"
                                    />
                                </div>

                                <div className="flex flex-col gap-6">
                                    <div className="flex justify-between items-end">
                                        <label className="text-[#00D4FF] font-mono text-[10px] uppercase tracking-[0.3em]">Credit Threshold</label>
                                        <div className="text-5xl font-bebas text-[#F7931A] tracking-wider">{threshold.toFixed(1)} <span className="text-xl text-gray-500">BTC</span></div>
                                    </div>
                                    <input
                                        type="range"
                                        min="0.1"
                                        max="10"
                                        step="0.1"
                                        value={threshold}
                                        onChange={(e) => setThreshold(parseFloat(e.target.value))}
                                        className="w-full h-1 bg-[#222] rounded-lg appearance-none cursor-pointer accent-[#F7931A]"
                                    />
                                </div>

                                <button
                                    onClick={handleGenerate}
                                    disabled={isGenerating || !btcAddress}
                                    className="w-full py-5 bg-[#F7931A] text-black font-bebas text-3xl uppercase tracking-widest rounded-2xl hover:bg-[#E87E04] transition-all disabled:opacity-30 disabled:cursor-not-allowed group flex items-center justify-center gap-4"
                                >
                                    {isGenerating ? "Processing..." : "Generate Proof"}
                                    {!isGenerating && <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />}
                                </button>
                            </motion.div>

                            {/* Terminal / Result Panel */}
                            <AnimatePresence>
                                {(isGenerating || proofData) && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="bg-[#050505] border border-[#1a1a1a] rounded-[40px] p-10 min-h-[400px] font-mono shadow-[0_0_80px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col"
                                    >
                                        {/* Result View */}
                                        {showResult && proofData ? (
                                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-8 h-full">
                                                <div className="flex items-center gap-4 border-b border-[#222] pb-6">
                                                    {proofData.verified ? (
                                                        <>
                                                            <div className="w-12 h-12 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                                                                <ShieldCheck className="w-6 h-6 text-green-500" />
                                                            </div>
                                                            <div>
                                                                <h3 className="text-white font-bebas text-4xl uppercase tracking-wider">Proof Validated</h3>
                                                                <p className="text-gray-500 text-[10px] uppercase tracking-widest">Network: {proofData.network}</p>
                                                            </div>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center">
                                                                <AlertCircle className="w-6 h-6 text-red-500" />
                                                            </div>
                                                            <div>
                                                                <h3 className="text-white font-bebas text-4xl uppercase tracking-wider">Threshold Not Met</h3>
                                                                <p className="text-gray-500 text-[10px] uppercase tracking-widest">Network: {proofData.network}</p>
                                                            </div>
                                                        </>
                                                    )}
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    <div className="flex flex-col gap-2">
                                                        <span className="text-[#00D4FF] text-[10px] uppercase tracking-widest">BTC Balance</span>
                                                        <span className={`text-white bg-white/5 p-3 rounded-lg border border-[#222] ${proofData.verified ? 'blur-sm hover:blur-none' : ''} transition-all cursor-help select-none`}>
                                                            {proofData.verified ? "REDACTED" : "INSUFFICIENT FUNDS"}
                                                        </span>
                                                    </div>
                                                    <div className="flex flex-col gap-2">
                                                        <span className="text-[#00D4FF] text-[10px] uppercase tracking-widest">Threshold Target</span>
                                                        <span className={`${proofData.verified ? 'text-green-500 bg-green-500/5 border-green-500/10' : 'text-red-500 bg-red-500/5 border-red-500/10'} p-3 rounded-lg border font-bold uppercase tracking-widest`}>
                                                            &gt;= {threshold.toFixed(1)} BTC
                                                        </span>
                                                    </div>
                                                    {proofData.verified && (
                                                        <div className="flex flex-col gap-2 md:col-span-2">
                                                            <span className="text-[#F7931A] text-[10px] uppercase tracking-widest">Starknet Proof Hash</span>
                                                            <span className="text-gray-400 bg-white/5 p-3 rounded-lg border border-[#222] text-[9px] truncate"><ScrambleText text={proofData.hash} duration={1200} /></span>
                                                        </div>
                                                    )}
                                                </div>

                                                <button
                                                    onClick={() => { setProofData(null); setShowResult(false); }}
                                                    className="mt-auto py-3 border border-[#333] text-gray-500 hover:text-white rounded-xl text-[10px] uppercase tracking-[0.3em] font-mono transition-all"
                                                >
                                                    Start New Verification
                                                </button>
                                            </motion.div>
                                        ) : (
                                            /* Terminal View */
                                            <div className="flex flex-col gap-3">
                                                <div className="flex items-center justify-between border-b border-[#111] pb-4 mb-4">
                                                    <div className="flex items-center gap-3">
                                                        <Terminal className="w-4 h-4 text-[#F7931A]" />
                                                        <span className="text-[#F7931A] text-[10px] uppercase tracking-widest">ZK_PROVER_V1.0</span>
                                                    </div>
                                                    <div className="flex gap-2">
                                                        <div className="w-2 h-2 rounded-full bg-red-500 opacity-30" />
                                                        <div className="w-2 h-2 rounded-full bg-yellow-500 opacity-30" />
                                                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                                    </div>
                                                </div>
                                                {terminalText.map((text, i) => (
                                                    <motion.div
                                                        key={i}
                                                        initial={{ opacity: 0, x: -10 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        className="text-[#00D4FF] text-xs font-mono"
                                                    >
                                                        <ScrambleText text={text} duration={400} />
                                                    </motion.div>
                                                ))}
                                                <motion.div
                                                    animate={{ opacity: [0, 1, 0] }}
                                                    transition={{ repeat: Infinity, duration: 0.8 }}
                                                    className="w-2 h-4 bg-[#F7931A] inline-block"
                                                />
                                            </div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    )}
                </motion.div>
            </div>
        </main>
    );
}
