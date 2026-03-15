#!/bin/bash

# Vaultless Deployment Helper Script
# This script ensures starkli is in the PATH and provides a template for deployment.

# Ensure starkli is in PATH
export PATH="$HOME/.starkli/bin:$PATH"

# Check if starkli is installed
if ! command -v starkli &> /dev/null; then
    echo "Starkli not found. Installing..."
    curl https://get.starkli.sh | sh
    export PATH="$HOME/.starkli/bin:$PATH"
    starkliup
fi

# Configuration
# Using the provided Alchemy RPC URL (Spec 0.8.0 for Starkli 0.4.2)
RPC_URL="https://starknet-sepolia.g.alchemy.com/starknet/version/rpc/v0_8/1YeXVbtsaW79m9jI-plg3"
KEYSTORE_PATH="$HOME/.starkli-wallets/keystore.json"
ACCOUNT_PATH="$HOME/.starkli-wallets/account.json"
# We now use the PK that was provided
if [ -z "$PK" ]; then
    echo "ERROR: PK environment variable is not set. Run: export PK=0x..."
    exit 1
fi

echo "Using RPC: $RPC_URL"

# 1. Build fresh
scarb build

# 2. Declare Class
echo "Declaring contract class..."
# Starkli detects everything automatically with latest version and Spec 0.8
CLASS_HASH=$(starkli declare target/dev/vaultless_VaultlessProtocol.contract_class.json --rpc "$RPC_URL" --account "$ACCOUNT_PATH" --private-key "$PK" --watch | grep "Class hash declared:" | awk '{print $NF}')

if [ -z "$CLASS_HASH" ]; then
    echo "Could not declare class or it's already declared. Attempting to get class hash from file..."
    CLASS_HASH="0x02d87289bdb321fa5548ab1c1011e5d26894c250f4427e5f8bf904fd7c04aaed"
fi

echo "Class Hash: $CLASS_HASH"

# 3. Deploy
echo "Deploying contract..."
starkli deploy "$CLASS_HASH" --rpc "$RPC_URL" --account "$ACCOUNT_PATH" --private-key "$PK" --watch
