"use client";

import { useEffect, useState } from "react";
import { readQuestion, submitAnswer, fetchLeaderboard } from "@/lib/contract";
import { useParams } from "next/navigation";

export default function RoomPage() {
  const { roomId } = useParams();
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [leaderboard, setLeaderboard] = useState<any[]>([]);

  // Ensure roomId is always a string
  const roomIdStr = Array.isArray(roomId) ? roomId[0] : roomId;

  useEffect(() => {
    async function load() {
      if (!roomIdStr) return;
      const q = await readQuestion(roomIdStr);
      setQuestion(q as string);
      const lb: any = await fetchLeaderboard(roomIdStr);
      setLeaderboard(lb);
    }
    load();
  }, [roomIdStr]);

  const handleSubmit = async () => {
    if (!roomIdStr) return;
    await submitAnswer(roomIdStr, answer);
    const lb: any = await fetchLeaderboard(roomIdStr);
    setLeaderboard(lb);
  };

  return (
    <div>
      <h2>Room: {roomId}</h2>
      <p>{question}</p>

      <textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />

      <button onClick={handleSubmit}>Submit Answer</button>

      <h3>Leaderboard:</h3>
      {leaderboard.map(([player, ans]: any, i: number) => (
        <div key={i}>
          {player.substring(0, 6)}... — ({ans.length} chars)
        </div>
      ))}
    </div>
  );
}
