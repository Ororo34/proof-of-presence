import crypto from "crypto";

export function generateProof(signal) {
  const rawData = `${signal.deviceId}-${signal.towerId}-${signal.timestamp}`;
  const hash = crypto.createHash("sha256").update(rawData).digest("hex");
  console.log("✅ Proof generated:", hash);
  return { ...signal, proof: hash };
}
