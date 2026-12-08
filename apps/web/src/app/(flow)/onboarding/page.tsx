import type { Metadata } from "next";
import { TopTenPicker } from "@/features/onboarding/top-ten-picker";
import { APP_NAME } from "@/config/brand";

export const metadata: Metadata = { title: "Pick your top 10" };

export default function OnboardingPage() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-4 p-5">
      <header className="flex flex-col gap-1.5">
        <span className="text-[13px] text-mist">Welcome to {APP_NAME}</span>
        <h1 className="text-[26px] leading-tight font-extrabold">Pick the 10 films that shaped your taste</h1>
      </header>
      <TopTenPicker />
    </div>
  );
}
