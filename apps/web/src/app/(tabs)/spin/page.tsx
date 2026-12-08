import type { Metadata } from "next";
import { SpinMachine } from "@/features/spin/spin-machine";

export const metadata: Metadata = { title: "Spin" };

export default function SpinPage() {
  return (
    <div className="flex flex-col gap-4 p-5 lg:p-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-[26px] font-extrabold">Spin</h1>
        <p className="text-sm leading-snug text-mist">
          Let chance pick a country and a decade. Lock the one you like and spin the other.
        </p>
      </header>
      <div className="max-w-xl">
        <SpinMachine />
      </div>
    </div>
  );
}
