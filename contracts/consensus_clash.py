# { "Depends": "py-genlayer:test" }

from genlayer import *
from dataclasses import dataclass, field
from typing import Dict


# -----------------------------
# Data Models
# -----------------------------

@dataclass
class Room:
    """
    A Consensus Clash game room.
    """
    creator: str
    topic: str
    question: str
    answers: Dict[str, str] = field(default_factory=dict)
    finalized: bool = False


# -----------------------------
# GenLayer Intelligent Contract
# -----------------------------

class ConsensusClash(gl.Contract):
    """
    Consensus Clash Intelligent Contract
    -----------------------------------
    - AI question generated on-chain
    - Immutable game state
    - Wallet-based submissions
    - Deterministic leaderboard
    """

    def __init__(self):
        super().__init__()
        self.rooms = gl.Map()

    # -----------------------------
    # Room Creation (AI on-chain)
    # -----------------------------

    @gl.method
    def create_room(self, topic: str) -> str:
        """
        Creates a new game room and generates
        an AI-style question deterministically.
        """
        room_id = str(gl.randint(100000, 999999))

        question = (
            f"You are part of a decentralized community discussing '{topic}'. "
            f"What outcome do you believe is most likely, and why?"
        )

        self.rooms[room_id] = Room(
            creator=gl.caller(),
            topic=topic,
            question=question
        )

        return room_id

    # -----------------------------
    # Read Methods
    # -----------------------------

    @gl.method
    def get_question(self, room_id: str) -> str:
        room = self._get_room(room_id)
        return room.question

    # -----------------------------
    # Game Play
    # -----------------------------

    @gl.method
    def submit_answer(self, room_id: str, answer: str):
        room = self._get_room(room_id)

        if room.finalized:
            raise Exception("Game already finalized")

        caller = gl.caller()

        if caller in room.answers:
            raise Exception("Player already submitted")

        room.answers[caller] = answer
        self.rooms[room_id] = room

    # -----------------------------
    # Leaderboard (Consensus Logic)
    # -----------------------------

    @gl.method
    def get_leaderboard(self, room_id: str):
        """
        Returns a deterministic leaderboard.
        Ranking is based on answer length
        as a proxy for reasoning depth.
        """
        room = self._get_room(room_id)

        leaderboard = sorted(
            room.answers.items(),
            key=lambda x: len(x[1]),
            reverse=True
        )

        return leaderboard

    # -----------------------------
    # Internal Helpers
    # -----------------------------

    def _get_room(self, room_id: str) -> Room:
        room = self.rooms.get(room_id)
        if not room:
            raise Exception("Room not found")
        return room
