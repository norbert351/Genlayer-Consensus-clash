import { createClient } from "genlayer-js";
import { studionet } from "genlayer-js/chains";

// Create the client for reading + writing contract calls
export const glClient = createClient({
  chain: studionet, // or your chosen chain (testnet, localnet, etc.)
  account: undefined, // MetaMask signer will be provided at write time
});
