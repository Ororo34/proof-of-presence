# 🛰️ Proof of Presence (PoP)

A **privacy-preserving, low-power tracking protocol** that proves a device’s presence through lightweight base-station signaling — without sharing exact GPS coordinates.  
Built for the **DePIN × Mobile Infrastructure** track of the Cypherpunk Hackathon.

## 🌍 Overview

PoP enables **verifiable proofs of presence** using the minimal communication that already occurs between mobile devices and base stations (e.g., signal strength / antenna handshake).  
These micro-signals are written to the blockchain, creating a **decentralized and privacy-safe location infrastructure**.

## 🧠 Core Idea

- **Low-Power Architecture:** Uses minimal signaling data instead of continuous GPS.  
- **Privacy by Design:** Records only “proof of being there,” not coordinates.  
- **DePIN Integration:** Devices act as nodes, contributing to a distributed safety network.  
- **Token Incentives:** Users who relay or verify presence earn contribution rewards.

## 🧩 Tech Stack

| Layer | Tool / Framework |
|-------|------------------|
| Smart Contracts | Solana (Rust) |
| Frontend | React Native / Expo |
| Backend | Node.js / Express |
| Data Layer | IPFS / Arweave (for proofs) |
| Blockchain Interaction | Solana Web3.js |
| Wallet | Phantom / Solflare Integration |

# Proof of Presence Demo

A minimal demo showing how base station signals can be converted into blockchain proofs.


```bash
# Clone the repo
git clone https://github.com/yourusername/proof-of-presence.git
cd proof-of-presence

node src/main.js
```
## Example Output

```
📡 Received signal: { deviceId: 'device-001', towerId: 'tower-A', signalStrength: -72, timestamp: 1730354400000 }
✅ Proof generated: 3f1b91a97a0e...
🔗 Proof written to chain. Current chain length: 1
```

## 🚀 How It Works

1. A mobile device periodically exchanges micro-signals with nearby base stations.  
2. Each signal exchange generates a **cryptographic proof of presence**.  
3. Proofs are anchored to the blockchain, ensuring verifiable authenticity.  
4. Third parties (e.g., family, rescue teams, or IoT services) can verify proofs without accessing personal data.  

## 💡 Use Cases

- 🐾 **Pet tracking** — Low-power presence verification without GPS collars  
- 👴 **Elderly safety** — Privacy-safe confirmation of wellbeing  
- 🏔️ **Outdoor / hiking safety** — Proof of location trail for emergency response  
- 🛰️ **Disaster response** — Lightweight network verification under weak signal conditions  

## 🧱 Architecture Diagram (concept)

```
[Device] ⇄ [Base Station Signal] ⇄ [Proof Generator] ⇄ [Solana Smart Contract]
                                               ↓
                                     [Verifier / Token Incentive Layer]
```

## 💰 Token Model (WIP)

- **Proof Tokens (PoP):** Reward for providing verifiable presence data  
- **Verifier Rewards:** Incentive for validating proofs  
- **Governance:** DAO-style model for infrastructure decisions  

## 🧪 Current Progress

- ✅ MVP prototype in React Native  
- ✅ Basic Solana smart contract for proof verification  
- 🔄 Ongoing integration with LoRa / BLE for ultra-low-power tests  

## 🧑‍💻 Team

- Developer: Ororo34 

## 📄 Pitch Deck

You can view the full project pitch here:  
👉 [Proof of Presence Pitch Deck (PDF)](./pitch.pdf)

## 📬 Contact

**GitHub:** [https://github.com/ororo34/proof-of-presence](https://github.com/ororo34/proof-of-presence)  
**Email:** negimaru22@gmail.com
