/**
 * Service to interact with Herodotus API for fetching BTC state
 * In a real-world scenario, you would make calls to Herodotus API here.
 * For now, this is simulated to show the integration architecture.
 */
export declare function generateProofService(btc_address: string, threshold: number): Promise<{
    proof_hash: string | null;
    verified: boolean;
    balance: string;
    threshold: number;
    timestamp: string;
}>;
//# sourceMappingURL=herodotus.d.ts.map