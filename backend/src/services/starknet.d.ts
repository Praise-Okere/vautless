export declare function submitProofService(proof_hash: string, threshold: number, timestamp: string): Promise<string>;
export declare function getProofService(address: string): Promise<{
    verified: boolean;
    metadata: string;
    network: string;
}>;
//# sourceMappingURL=starknet.d.ts.map