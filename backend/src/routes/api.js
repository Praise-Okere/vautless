"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const herodotus_1 = require("../services/herodotus");
const starknet_1 = require("../services/starknet");
const router = (0, express_1.Router)();
router.post('/generate-proof', async (req, res) => {
    try {
        const { btc_address, threshold } = req.body;
        if (!btc_address || threshold === undefined) {
            return res.status(400).json({ error: 'Missing btc_address or threshold' });
        }
        const result = await (0, herodotus_1.generateProofService)(btc_address, threshold);
        res.json(result);
    }
    catch (error) {
        console.error('Error generating proof:', error);
        res.status(500).json({ error: 'Internal server error while generating proof' });
    }
});
router.post('/submit-proof', async (req, res) => {
    try {
        const { proof_hash, threshold, timestamp } = req.body;
        if (!proof_hash || threshold === undefined || !timestamp) {
            return res.status(400).json({ error: 'Missing required proof fields' });
        }
        const txHash = await (0, starknet_1.submitProofService)(proof_hash, threshold, timestamp);
        res.json({ success: true, txHash });
    }
    catch (error) {
        console.error('Error submitting proof:', error);
        res.status(500).json({ error: 'Internal server error while submitting proof to Starknet' });
    }
});
router.get('/proof/:address', async (req, res) => {
    try {
        const btcAddress = req.params.address;
        const proofData = await (0, starknet_1.getProofService)(btcAddress);
        res.json(proofData);
    }
    catch (error) {
        console.error('Error fetching proof:', error);
        res.status(500).json({ error: 'Internal server error fetching proof' });
    }
});
exports.default = router;
//# sourceMappingURL=api.js.map