"use client";
import { motion } from "framer-motion";
import { BookOpen, Terminal, CheckCircle2 } from "lucide-react";

export default function DocsPage() {
    const userGuide = [
        "Connect Wallet (ArgentX) to the Vaultless dashboard.",
        "Enter your Bitcoin address securely in the interface.",
        "Select your credit threshold (0.1 - 10 BTC).",
        "Generate a cryptographically-verifiable proof using ZK logic."
    ];

    return (
        <main className="min-h-screen bg-[#080808] pt-32 pb-20 px-6">
            <div className="max-w-7xl mx-auto flex flex-col items-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-7xl md:text-9xl font-bebas text-white mb-6 uppercase tracking-tight"
                >
                    Documentation
                </motion.h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 w-full max-w-6xl mt-24">
                    {/* User Guide */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col gap-10"
                    >
                        <div className="flex items-center gap-4 border-b border-[#222] pb-6">
                            <BookOpen className="w-10 h-10 text-[#F7931A]" />
                            <h2 className="text-5xl font-bebas text-white mt-1">User Guide</h2>
                        </div>
                        <ul className="flex flex-col gap-8">
                            {userGuide.map((step, index) => (
                                <li key={index} className="flex gap-6 items-start group">
                                    <div className="w-8 h-8 rounded-full border border-[#F7931A] text-[#F7931A] text-xs font-mono flex items-center justify-center mt-1 group-hover:bg-[#F7931A] group-hover:text-black transition-all">
                                        {index + 1}
                                    </div>
                                    <p className="text-gray-400 font-mono text-sm leading-relaxed max-w-sm">{step}</p>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Developer Guide */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col gap-10"
                    >
                        <div className="flex items-center gap-4 border-b border-[#222] pb-6">
                            <Terminal className="w-10 h-10 text-[#00D4FF]" />
                            <h2 className="text-5xl font-bebas text-white mt-1">Developer Guide</h2>
                        </div>
                        <div className="flex flex-col gap-10">
                            <div>
                                <h3 className="text-gray-500 font-mono text-xs uppercase tracking-widest mb-6 border-l-2 border-[#00D4FF] pl-4">Get Proof Snapshot</h3>
                                <div className="bg-[#0c0c0c] border border-[#1a1a1a] p-8 rounded-2xl font-mono text-xs text-[#00D4FF] overflow-x-auto whitespace-pre">
                                    {`const result = await vaultless.get_proof(btcAddress);
if (result.is_verified) {
    return result.metadata;
}`}
                                </div>
                            </div>
                            <div>
                                <h3 className="text-gray-500 font-mono text-xs uppercase tracking-widest mb-6 border-l-2 border-green-500 pl-4">Verify On-Chain</h3>
                                <div className="bg-[#0c0c0c] border border-[#1a1a1a] p-8 rounded-2xl font-mono text-xs text-green-500 overflow-x-auto whitespace-pre">
                                    {`const isValid = await starknet.verify_proof(
    proof_hash,
    public_signals
);
console.log("Success:", isValid);`}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
}
