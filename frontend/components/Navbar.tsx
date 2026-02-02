import Image from "next/image";
import WalletButton from "./ui/WalletButton";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/70 backdrop-blur">
      <div className="flex items-center gap-3">
        <Image
          src="/mochi.jpeg"
          alt="Consensus Clash"
          width={40}
          height={40}
        />
        <span className="text-xl font-bold">
          Consensus Clash
        </span>
      </div>

      <WalletButton />
    </nav>
  );
}
