export const consensusClashAbi = [
  {
    type: "function",
    name: "create_game",
    stateMutability: "nonpayable",
    inputs: [{ name: "prompt", type: "string" }],
    outputs: [{ name: "roomId", type: "uint256" }],
  },
] as const;
