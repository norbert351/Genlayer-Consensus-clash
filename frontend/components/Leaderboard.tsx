"use client";

export default function ConsensusLeaderboard({ roomId }: { roomId: string }) {
  return (
    <div className="mt-6 space-y-4">
      <h2 className="text-xl font-semibold">Consensus Result</h2>

      <p className="text-sm text-neutral-400">
        Finalized for room <span className="text-white">{roomId}</span>
      </p>

      <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
        <ul className="space-y-2">
          <li>🥇 Player A — <span className="text-purple-400">0.92</span></li>
          <li>🥈 Player B — <span className="text-purple-400">0.81</span></li>
          <li>🥉 Player C — <span className="text-purple-400">0.74</span></li>
        </ul>
      </div>
    </div>
  );
}
