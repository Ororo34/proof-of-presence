const chain = [];

export function writeToChain(proof) {
  chain.push(proof);
  console.log("🔗 Proof written to chain. Current chain length:", chain.length);
}
