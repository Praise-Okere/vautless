"use client";
import { motion } from "framer-motion";
import { FileText, Download } from "lucide-react";

export default function WhitepaperPage() {
    return (
        <main className="min-h-screen bg-[#080808] pt-32 pb-20 px-6">
            <div className="max-w-7xl mx-auto flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-4 mb-24 cursor-pointer group"
                >
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center border border-[#333] group-hover:bg-[#F7931A] transition-all">
                        <FileText className="w-8 h-8 text-[#F7931A] group-hover:text-black" />
                    </div>
                    <h1 className="text-7xl md:text-9xl font-bebas text-white uppercase mt-2">Whitepaper</h1>
                </motion.div>

                <div className="w-full max-w-4xl bg-[#0c0c0c] border border-[#1a1a1a] rounded-[40px] p-10 md:p-20 shadow-[0_0_100px_rgba(0,0,0,0.8)] relative group">
                    <button className="absolute -top-6 right-10 bg-[#F7931A] text-black px-6 py-3 rounded-full font-mono text-[10px] uppercase tracking-widest flex items-center gap-3 active:scale-95 transition-all shadow-[0_0_20px_rgba(247,147,26,0.3)] hover:shadow-[0_0_30px_rgba(247,147,26,0.5)]">
                        <Download className="w-4 h-4" /> Download PDF
                    </button>

                    <article className="prose prose-invert max-w-none text-[#999] font-mono text-sm leading-relaxed space-y-16">
                        <section>
                            <h2 className="text-[#F7931A] font-bebas text-4xl uppercase mb-8">1. Abstract</h2>
                            <p>
                                Vaultless introduces a decentralized, non-custodial framework for verifying Bitcoin creditworthiness atop the Starknet L2 network.
                                By utilizing Herodotus for trustless data retrieval and Garaga for efficient ZK-proving, the protocol enables users to demonstrate they hold
                                specific Bitcoin thresholds without revealing sensitive address or balance data.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-[#00D4FF] font-bebas text-4xl uppercase mb-8">2. Problem Statement</h2>
                            <p>
                                Traditional financial auditing and credit verification processes are inherently invasive, requiring users to share extensive financial
                                histories and identities. In the trustless digital economy, there is a clear demand for "Proof of Reserve" that preserves
                                individual sovereignty and privacy.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-[#F7931A] font-bebas text-4xl uppercase mb-8">3. Solution</h2>
                            <p>
                                Vaultless leverages Zero-Knowledge Proofs (ZKPs) to bridge the transparency of the Bitcoin blockchain with the computational
                                efficiency of Starknet. This allows for a verifiable "snapshot" of wealth that is cryptographically validated and on-chain verified.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-[#00D4FF] font-bebas text-4xl uppercase mb-8">4. Privacy Guarantees</h2>
                            <ul className="list-disc pl-6 space-y-4 marker:text-[#F7931A]">
                                <li><strong>Full Redaction:</strong> Balance and address details are hashed and never stored on-chain.</li>
                                <li><strong>One-Way Proofs:</strong> Verification cannot be reversed to reveal underlying data.</li>
                                <li><strong>Merkle Integrity:</strong> Proofs are inherently tied to the state root of the Bitcoin mainnet.</li>
                            </ul>
                        </section>

                        <section className="pt-10 border-t border-[#222]">
                            <h2 className="text-white font-bebas text-4xl uppercase mb-8">5. Roadmap v1.0</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="p-6 rounded-2xl bg-white/5 border border-[#222]">
                                    <h4 className="text-[#F7931A] font-bebas text-2xl mb-2">Q1 2026: Core Launch</h4>
                                    <p className="text-gray-500 text-xs">Starknet Sepolia deployment. Initial Herodotus integration.</p>
                                </div>
                                <div className="p-6 rounded-2xl bg-white/5 border border-[#222]">
                                    <h4 className="text-[#00D4FF] font-bebas text-2xl mb-2">Q2 2026: Expansion</h4>
                                    <p className="text-gray-500 text-xs">Mainnet bridge. Support for multi-sig and SegWit addresses.</p>
                                </div>
                            </div>
                        </section>
                    </article>
                </div>
            </div>
        </main>
    );
}
