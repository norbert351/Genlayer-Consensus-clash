"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createRoom } from "@/lib/contract";
import { glClient } from "@/lib/genlayer";

export default function CreateRoom() {
  const [topic, setTopic] = useState("");
  const router = useRouter();

  const handleCreate = async () => {
    if (!topic) return;

    const txHash = await createRoom(topic);
    await glClient.waitForTransactionReceipt({
      hash: txHash,
    });

    // Contract returns roomId as string
    const roomId = await glClient.readContract({
      address: process.env.NEXT_PUBLIC_CONTRACT_ADDRESS! as `0x${string}`,
      functionName: "create_room",
      args: [topic],
    });

    router.push(`/room/${roomId}`);
  };

  return (
    <div>
      <input
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="Topic"
      />
      <button onClick={handleCreate}>Create Room</button>
    </div>
  );
}
