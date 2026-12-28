import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#050b14]">
      <Navbar />
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <p className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
          This node isn&apos;t on the network.
        </h1>
        <p className="mt-3 max-w-md text-sm text-slate-400">
          The page you are looking for may have moved or doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="mt-6 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
        >
          Back to Home
        </Link>
      </main>
      <Footer />
    </div>
  );
}
