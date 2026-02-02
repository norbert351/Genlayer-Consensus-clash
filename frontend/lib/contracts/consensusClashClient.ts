"use client";

import { createMetaMaskWalletClient } from "@/lib/genlayer/client";
import { studionet } from "genlayer-js/chains";
import { CONSENSUS_CLASH_ADDRESS } from "./consensusClash";
import { consensusClashAbi } from "./consensusClashAbi";
import type { Chain } from "viem";

export async function createGame(prompt: string) {
  const walletClient = createMetaMaskWalletClient();

  if (!walletClient) {
    throw new Error("Wallet not connected");
  }

  const [account] = await walletClient.getAddresses();

  if (!account) {
    throw new Error("No wallet account found");
  }

  const txHash = await walletClient.writeContract({
   chain: studionet as unknown as Chain, // ✅ REQUIRED (this fixes your error)
    address: CONSENSUS_CLASH_ADDRESS as `0x${string}`,
    abi: consensusClashAbi,
    functionName: "create_game",
    args: [prompt],
    account,
  });

  return txHash;
}
