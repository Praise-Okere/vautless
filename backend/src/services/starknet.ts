import { RpcProvider, Account, Contract, CallData, uint256 } from 'starknet';

// Initialize provider
const providerUrl = process.env.STARKNET_PROVIDER_URL || 'https://starknet-sepolia.public.blastapi.io/rpc/v0_7';
const provider = new RpcProvider({ nodeUrl: providerUrl });

// Ensure starknet private key and address are in ENV
const privateKey = process.env.STARKNET_PRIVATE_KEY || '';
const accountAddress = process.env.STARKNET_ACCOUNT_ADDRESS || '';

// Contract address we will interact with
const contractAddress = process.env.CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000000000000000000000000000'; // Placeholder

export async function submitProofService(proof_hash: string, threshold: number, timestamp: string) {
    if (!privateKey || !accountAddress) {
        console.warn('Starknet account not configured, simulating proof submission.');
        return `mock_tx_hash_${Date.now()}`;
    }

    const account = new Account({ provider, address: accountAddress, signer: privateKey });
    // Note: If you encounter 'Expected 1 argument' at runtime, wrap as: new Account(provider, accountAddress, privateKey)
    // The IDE linting might be confused by different starknet v6/v9 versions.
    // In starknet v6+ it is often (provider, address, pk) or (provider, address, signer)

    console.log(`Submitting proof to Starknet Sepolia... hash: ${proof_hash}, threshold: ${threshold}`);

    try {
        const timestampMs = Math.floor(new Date(timestamp).getTime() / 1000); // Usually seconds in Starknet, adjust if ms needed
        const thresholdSatoshis = BigInt(Math.floor(threshold * 1e8));
        const thresholdUint256 = uint256.bnToUint256(thresholdSatoshis);

        // The call data for the smart contract's `submit_proof` function
        // Arguments: proof_hash (felt252), threshold (u256), timestamp (u64)
        const callData = [
            proof_hash,
            thresholdUint256.low,
            thresholdUint256.high,
            timestampMs
        ];

        const { transaction_hash } = await account.execute({
            contractAddress,
            entrypoint: 'submit_proof',
            calldata: callData,
        });

        console.log(`Proof submitted! Tx Hash: ${transaction_hash}`);
        return transaction_hash;
    } catch (error) {
        console.error('Failed to submit starknet transaction', error);
        throw error;
    }
}

export async function getProofService(address: string) {
    // Normally you would do `provider.callContract`
    // Mocking the retrieve process
    console.log(`Fetching proof status for ${address} from contract ${contractAddress}`);

    return {
        verified: true,
        metadata: "Retrieved metadata from contract",
        network: "Starknet Sepolia"
    };
}
