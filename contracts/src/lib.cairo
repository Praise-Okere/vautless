#[starknet::interface]
pub trait IVaultless<TContractState> {
    fn submit_proof(ref self: TContractState, proof_hash: felt252, threshold: u256, timestamp: u64);
    fn verify_proof(self: @TContractState, address: felt252) -> bool;
    fn get_proof(self: @TContractState, address: felt252) -> ProofMetadata;
    fn get_version(self: @TContractState) -> felt252;
}

#[derive(Drop, Serde, starknet::Store)]
pub struct ProofMetadata {
    pub proof_hash: felt252,
    pub threshold: u256,
    pub timestamp: u64,
}

#[starknet::contract]
mod VaultlessProtocol {
    use starknet::storage::{Map, StorageMapReadAccess, StorageMapWriteAccess};
    use starknet::{ContractAddress, get_caller_address};
    use super::{IVaultless, ProofMetadata};

    #[storage]
    struct Storage {
        proofs: Map<felt252, ProofMetadata>,
        verified_addresses: Map<felt252, bool>,
        version: felt252,
    }

    #[event]
    #[derive(Drop, starknet::Event)]
    pub enum Event {
        ProofSubmitted: ProofSubmitted,
    }

    #[derive(Drop, starknet::Event)]
    pub struct ProofSubmitted {
        #[key]
        pub user: felt252,
        pub proof_hash: felt252,
        pub threshold: u256,
        pub timestamp: u64,
    }

    #[constructor]
    fn constructor(ref self: ContractState) {
        self.version.write('1.0.2');
    }

    #[abi(embed_v0)]
    impl VaultlessProtocol of IVaultless<ContractState> {
        fn submit_proof(
            ref self: ContractState, proof_hash: felt252, threshold: u256, timestamp: u64,
        ) {
            let caller: ContractAddress = get_caller_address();
            let btc_address: felt252 = caller.into();

            let user_proof = ProofMetadata { proof_hash, threshold, timestamp };

            self.proofs.write(btc_address, user_proof);
            self.verified_addresses.write(btc_address, true);

            self
                .emit(
                    Event::ProofSubmitted(
                        ProofSubmitted { user: btc_address, proof_hash, threshold, timestamp },
                    ),
                );
        }

        fn verify_proof(self: @ContractState, address: felt252) -> bool {
            self.verified_addresses.read(address)
        }

        fn get_proof(self: @ContractState, address: felt252) -> ProofMetadata {
            self.proofs.read(address)
        }

        fn get_version(self: @ContractState) -> felt252 {
            self.version.read()
        }
    }
}
