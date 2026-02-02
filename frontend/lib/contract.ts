import { glClient } from "./genlayer";

export const CONTRACT_ADDRESS = process.env
  .NEXT_PUBLIC_CONTRACT_ADDRESS! as `0x${string}`;

// READ function
export async function readQuestion(roomId: string) {
  return await glClient.readContract({
    address: CONTRACT_ADDRESS,
    functionName: "get_question",
    args: [roomId],
  });
}

// WRITE functions
export async function createRoom(topic: string) {
  return await glClient.writeContract({
    address: CONTRACT_ADDRESS,
    functionName: "create_room",
    args: [topic],
    value: 0n,
  });
}

export async function submitAnswer(roomId: string, answer: string) {
  return await glClient.writeContract({
    address: CONTRACT_ADDRESS,
    functionName: "submit_answer",
    args: [roomId, answer],
    value: 0n,
  });
}

export async function fetchLeaderboard(roomId: string) {
  return await glClient.readContract({
    address: CONTRACT_ADDRESS,
    functionName: "get_leaderboard",
    args: [roomId],
  });
}
