"use client";

import { useState } from "react";
import { Button } from "./ui/button";

export default function SubmitAnswer({
  roomId,
  onFinalized,
}: {
  roomId: string;
  onFinalized: () => void;
}) {
  const [answer, setAnswer] = useState("");

  const submit = async () => {
    console.log("Answer:", answer);
  };

  const finalize = async () => {
    onFinalized();
  };

  return (
    <div className="mt-6 space-y-4">
      <h2 className="text-lg font-semibold">Submit Your Answer</h2>

      <textarea
        className="w-full min-h-[100px] rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
        placeholder="Your answer..."
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />

      <div className="flex gap-3">
        <Button className="flex-1" onClick={submit}>
          Submit
        </Button>

        <Button
          variant="outline"
          className="flex-1 border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white"
          onClick={finalize}
        >
          Finalize Game
        </Button>
      </div>
    </div>
  );
}
