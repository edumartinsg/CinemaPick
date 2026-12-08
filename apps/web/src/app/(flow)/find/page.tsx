import type { Metadata } from "next";
import { FindWizard } from "@/features/wizard/find-wizard";
import { FIND_ACTION } from "@/config/brand";

export const metadata: Metadata = { title: FIND_ACTION };

export default function FindPage() {
  return <FindWizard />;
}
