import { generateProof } from "./proofGenerator.js";
import { writeToChain } from "./blockchainMock.js";

const demoSignal = {
  deviceId: "device-001",
  towerId: "tower-A",
  signalStrength: -72,
  timestamp: Date.now(),
};

console.log("📡 Received signal:", demoSignal);

// Generate cryptographic-like proof (mock)
const proof = generateProof(demoSignal);

// Write to mock chain
writeToChain(proof);
