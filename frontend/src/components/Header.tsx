"use client";
import { Lock, LogOut } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useWallet } from "@/context/WalletContext";

export default function Header() {
    const { address, isConnected, isConnecting, connectWallet, disconnectWallet } = useWallet();

    const shortAddress = address ? `${address.slice(0, 6)}...${address.slice(-4)}` : "";

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-background/50 backdrop-blur-xl border-b border-[#1a1a1a]">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo Section */}
                <Link href="/">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-3 group cursor-pointer"
                    >
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F7931A] to-[#E87E04] flex items-center justify-center shadow-[0_0_20px_rgba(247,147,26,0.3)] group-hover:shadow-[0_0_30px_rgba(247,147,26,0.5)] transition-all">
                            <Lock className="w-5 h-5 text-black fill-black" />
                        </div>
                        <span className="font-bebas text-3xl tracking-tight text-white uppercase mt-1">
                            Vaultless
                        </span>
                    </motion.div>
                </Link>

                {/* Navigation Links */}
                <nav className="hidden md:flex items-center gap-10">
                    {[
                        { name: "Protocol", href: "/protocol" },
                        { name: "Security", href: "/security" },
                        { name: "Docs", href: "/docs" },
                        { name: "Whitepaper", href: "/whitepaper" }
                    ].map((item) => (
                        <Link key={item.name} href={item.href}>
                            <motion.span
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500 hover:text-white transition-all relative group cursor-pointer"
                            >
                                {item.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#F7931A] group-hover:w-full transition-all duration-300" />
                            </motion.span>
                        </Link>
                    ))}
                </nav>

                {/* Connect Wallet Button */}
                <div className="flex items-center gap-4">
                    {isConnected ? (
                        <div className="flex items-center gap-3">
                            <div className="px-4 py-2 border border-[#333] bg-white/5 rounded-lg flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                <span className="font-mono text-xs text-gray-300">{shortAddress}</span>
                            </div>
                            <button
                                onClick={disconnectWallet}
                                className="p-2.5 border border-[#333] text-gray-500 hover:text-red-500 hover:border-red-500/50 rounded-lg transition-all"
                                title="Disconnect Wallet"
                            >
                                <LogOut className="w-4 h-4" />
                            </button>
                        </div>
                    ) : (
                        <motion.button
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={connectWallet}
                            disabled={isConnecting}
                            className="px-8 py-2.5 border border-[#F7931A] text-[#F7931A] font-bebas text-xl tracking-wider uppercase rounded-lg hover:bg-[#F7931A] hover:text-black transition-all shadow-[0_0_15px_rgba(247,147,26,0.1)] hover:shadow-[0_0_25px_rgba(247,147,26,0.2)] disabled:opacity-50 disabled:cursor-not-allowed min-w-[180px]"
                        >
                            {isConnecting ? (
                                <span className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded-full border-2 border-t-transparent border-[#F7931A] animate-spin" />
                                    Connecting
                                </span>
                            ) : "Connect Wallet"}
                        </motion.button>
                    )}
                </div>
            </div>
        </header>
    );
}
