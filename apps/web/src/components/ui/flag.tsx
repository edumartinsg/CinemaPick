import type { FlagComponent } from "country-flag-icons/react/3x2";
import { BR, DK, FR, GB, IN, IR, IT, JP, KR, MX, SN, US } from "country-flag-icons/react/3x2";

/**
 * Only the flags the app can show today are imported.
 * Importing the whole set would ship around 250 SVG components to every visitor, so this map
 * grows with the catalogue and the bundle grows only when a new country can appear.
 */
const FLAGS: Record<string, FlagComponent> = {
  BR,
  DK,
  FR,
  GB,
  IN,
  IR,
  IT,
  JP,
  KR,
  MX,
  SN,
  US,
};

/** Names used by the film data, mapped to the ISO code the flag set is keyed by. */
const CODE_BY_NAME: Record<string, string> = {
  Brazil: "BR",
  Denmark: "DK",
  France: "FR",
  India: "IN",
  Iran: "IR",
  Italy: "IT",
  Japan: "JP",
  Mexico: "MX",
  Senegal: "SN",
  "South Korea": "KR",
  "United Kingdom": "GB",
  UK: "GB",
  "United States": "US",
};

interface CountryFlagProps {
  /** An ISO code such as BR, or a country name as it appears in the film data. */
  country: string;
  className?: string;
}

/**
 * A country flag that is hidden from assistive technology.
 * The country name always sits next to it in text, so announcing the flag too would be noise.
 * An unknown country renders nothing instead of a broken box.
 */
export function CountryFlag({ country, className }: CountryFlagProps) {
  const Flag = FLAGS[CODE_BY_NAME[country] ?? country.toUpperCase()];
  if (!Flag) return null;
  return <Flag aria-hidden="true" className={`rounded-[3px] ${className ?? "h-4 w-6"}`} />;
}
