import {
  Connection,
  Keypair,
  clusterApiUrl,
  LAMPORTS_PER_SOL
} from "@solana/web3.js";

import {
  createMint,
  getOrCreateAssociatedTokenAccount,
  mintTo
} from "@solana/spl-token";

// ===== CONFIG =====
const NETWORK = "devnet";
const TOKEN_DECIMALS = 9;
const TOTAL_SUPPLY = 1_000_000_000;

// ==================

async function main() {
  const connection = new Connection(clusterApiUrl(NETWORK), "confirmed");

  // Creator wallet (replace with real keypair)
  const creator = Keypair.generate();

  console.log("Creator:", creator.publicKey.toBase58());

  // Airdrop for devnet
  const sig = await connection.requestAirdrop(
    creator.publicKey,
    2 * LAMPORTS_PER_SOL
  );
  await connection.confirmTransaction(sig);

  // Create token mint
  const mint = await createMint(
    connection,
    creator,
    creator.publicKey,
    null,
    TOKEN_DECIMALS
  );

  console.log("Token Mint:", mint.toBase58());

  // Create token account
  const tokenAccount = await getOrCreateAssociatedTokenAccount(
    connection,
    creator,
    mint,
    creator.publicKey
  );

  // Mint supply
  await mintTo(
    connection,
    creator,
    mint,
    tokenAccount.address,
    creator,
    TOTAL_SUPPLY * 10 ** TOKEN_DECIMALS
  );

  console.log("Minted supply:", TOTAL_SUPPLY);
  console.log("Token Account:", tokenAccount.address.toBase58());

  console.log("✅ Token deployed successfully");
}

main().catch(console.error);
