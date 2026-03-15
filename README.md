# Vaultless Protocol

Zero-knowledge Bitcoin creditworthiness protocol on Starknet. Prove you hold above a BTC threshold without revealing your balance or address.

## Tech Stack
-   **Frontend**: Next.js, Tailwind CSS, Framer Motion
-   **Backend**: Node.js/Express, Starknet.js
-   **Smart Contracts**: Cairo 2.6, Scarb
-   **ZK Proofs**: Garaga, Herodotus API

## Structure
-   `/frontend`: Next.js web application with cinematic dark UI.
-   `/backend`: Express.js server for proof aggregation and Starknet interaction.
-   `/contracts`: Cairo source code for the Vaultless Starknet contract.

## Getting Started

### Prerequisites
-   Node.js & npm
-   Scarb (for contract development)

### Backend Setup
1. `cd backend`
2. `npm install`
3. Configure `.env` with your Starknet credentials.
4. `npm run dev`

### Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm run dev`

### Contract Setup
1. `cd contracts`
2. `scarb build`

## Features
-   **ZK Balance Checks**: Proofs are generated via Herodotus storage proofs.
-   **Threshold Verification**: Users only reveal if they meet a threshold (e.g., > 1 BTC).
-   **On-Chain Verification**: Proofs are submitted and verified on Starknet Sepolia.
-   **Cinematic UI**: A premium user experience with terminal-style proof generation.
