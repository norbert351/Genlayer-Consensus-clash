"use client";

import { useWallet } from "@/lib/genlayer/WalletProvider";

export default function WalletButton() {
  const {
    address,
    isConnected,
    isLoading,
    isMetaMaskInstalled,
    isOnCorrectNetwork,
    connectWallet,
    disconnectWallet,
    switchWalletAccount,
  } = useWallet();

  if (!isMetaMaskInstalled) {
    return (
      <button className="px-4 py-2 rounded-lg bg-zinc-700 text-white">
        Install MetaMask
      </button>
    );
  }

  if (isLoading) {
    return (
      <button className="px-4 py-2 rounded-lg bg-zinc-700 text-white">
        Loading…
      </button>
    );
  }

  if (!isConnected) {
    return (
      <button
        onClick={connectWallet}
        className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 transition"
      >
        Connect Wallet
      </button>
    );
  }

  if (!isOnCorrectNetwork) {
    return (
      <button className="px-4 py-2 rounded-lg bg-red-600">
        Wrong Network
      </button>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={switchWalletAccount}
        className="px-3 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700"
      >
        {address?.slice(0, 6)}…{address?.slice(-4)}
      </button>
      <button
        onClick={disconnectWallet}
        className="px-3 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-sm"
      >
        Disconnect
      </button>
    </div>
  );
}
