"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { connect, disconnect } from "get-starknet";

interface WalletContextType {
    address: string | null;
    isConnected: boolean;
    isConnecting: boolean;
    connectWallet: () => Promise<void>;
    disconnectWallet: () => Promise<void>;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: ReactNode }) {
    const [address, setAddress] = useState<string | null>(null);
    const [isConnecting, setIsConnecting] = useState(false);

    const connectWallet = async () => {
        setIsConnecting(true);
        console.log("Connect Wallet initiated");
        try {
            const starknet: any = await connect({
                modalMode: "alwaysAsk",
                modalTheme: "dark",
            });

            console.log("Starknet object:", starknet);

            if (starknet) {
                // Explicitly enable the wallet if needed
                if (!starknet.isConnected && starknet.enable) {
                    await starknet.enable();
                }

                if (starknet.isConnected) {
                    const walletAddress = starknet.selectedAddress || (starknet.account?.address);
                    console.log("Connected address:", walletAddress);
                    setAddress(walletAddress || null);
                } else {
                    console.warn("Wallet is not connected after attempt");
                }
            }
        } catch (error) {
            console.error("Failed to connect wallet:", error);
        } finally {
            setIsConnecting(false);
        }
    };

    const disconnectWallet = async () => {
        setIsConnecting(true);
        try {
            const starknet: any = await connect({ modalMode: "neverAsk" });
            if (starknet && starknet.disconnect) {
                await starknet.disconnect();
            }
            setAddress(null);
            console.log("Wallet disconnected");
        } catch (error) {
            console.error("Failed to disconnect wallet:", error);
        } finally {
            setIsConnecting(false);
        }
    };

    // Check for existing connection on mount
    useEffect(() => {
        const checkConnection = async () => {
            try {
                const starknet: any = await connect({ modalMode: "neverAsk" });
                if (starknet && starknet.isConnected) {
                    const walletAddress = starknet.selectedAddress || (starknet.account?.address);
                    setAddress(walletAddress || null);
                }
            } catch (err) {
                console.error("Auto-connect check failed:", err);
            }
        };
        checkConnection();
    }, []);

    return (
        <WalletContext.Provider value={{ address, isConnected: !!address, isConnecting, connectWallet, disconnectWallet }}>
            {children}
        </WalletContext.Provider>
    );
}

export function useWallet() {
    const context = useContext(WalletContext);
    if (context === undefined) {
        throw new Error("useWallet must be used within a WalletProvider");
    }
    return context;
}
