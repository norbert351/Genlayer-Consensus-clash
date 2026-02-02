"use client";

import CreateRoom from "@/components/CreateRoom";
import JoinRoom from "@/components/JoinRoom";

export default function Home() {
  return (
    <main className="min-h-screen from-black to-zinc-900 text-white">
      <div className="max-w-xl mx-auto mt-12 space-y-10 px-4">
        <CreateRoom />
        <JoinRoom />
      </div>
    </main>
  );
}
