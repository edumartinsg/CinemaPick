"use client";

import { useId, useState } from "react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { BANNERS, DEFAULT_BANNER_ID, findBanner } from "@/data/banners";
import { useStoredValue } from "@/lib/stored-value";

const STORAGE_KEY = "cinemapick.banner";

interface ProfileHeaderProps {
  name: string;
  subtitle: string;
}

/**
 * The top of the profile, with a banner the user picks from the curated library.
 * The choice is remembered in this browser only for now. When accounts exist it moves to the profile
 * record, and the picker keeps working because it only deals in banner ids.
 */
export function ProfileHeader({ name, subtitle }: ProfileHeaderProps) {
  const panelId = useId();
  const [storedId, choose] = useStoredValue(STORAGE_KEY, DEFAULT_BANNER_ID);
  const bannerId = findBanner(storedId).id;
  const [open, setOpen] = useState(false);

  return (
    <header className="flex flex-col">
      <div className="relative h-32 overflow-hidden sm:h-40 lg:rounded-2xl">
        <Banner banner={findBanner(bannerId)} className="size-full" />
        <Button
          variant="secondary"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="absolute right-3 bottom-3 min-h-9 bg-night/80 px-3 text-xs"
        >
          Change banner
        </Button>
      </div>

      {open && (
        <div
          id={panelId}
          role="radiogroup"
          aria-label="Choose a banner"
          className="grid grid-cols-4 gap-2 p-5 pb-0 lg:px-0"
        >
          {BANNERS.map((banner) => {
            const selected = banner.id === bannerId;
            return (
              <button
                key={banner.id}
                type="button"
                role="radio"
                aria-checked={selected}
                aria-label={banner.name}
                onClick={() => choose(banner.id)}
                className={`overflow-hidden rounded-lg border-2 transition-colors hover:border-accent ${
                  selected ? "border-brand" : "border-transparent"
                }`}
              >
                <Banner banner={banner} className="h-12 w-full" />
              </button>
            );
          })}
        </div>
      )}

      <div className="flex items-center gap-3.5 p-5 pb-0 lg:px-0">
        <div
          aria-hidden="true"
          className={`size-16 flex-none rounded-full border-4 border-night bg-poster ${open ? "" : "-mt-10"}`}
        />
        <div className="flex flex-1 flex-col gap-0.5">
          <h1 className="text-[22px] font-extrabold">{name}</h1>
          <span className="text-[13px] text-mist">{subtitle}</span>
        </div>
        <Button variant="secondary" className="px-3 text-[13px]">
          Share
        </Button>
      </div>
    </header>
  );
}
