"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function JoinRoom() {
  const [roomId, setRoomId] = useState("");
  const router = useRouter();

  return (
    <div className="bg-zinc-900 p-6 rounded-lg space-y-4">
      <h2 className="text-xl font-bold">Join Room</h2>
      <input
        placeholder="Paste room code"
        value={roomId}
        onChange={(e) => setRoomId(e.target.value)}
        className="w-full px-4 py-2 rounded bg-zinc-800"
      />
      <button
        onClick={() => router.push(`/room/${roomId}`)}
        className="w-full bg-green-600 py-2 rounded"
      >
        Join Room
      </button>
    </div>
  );
}
