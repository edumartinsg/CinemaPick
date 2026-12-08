import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-start justify-center gap-4 p-5">
      <h1 className="text-2xl font-extrabold">Nothing here</h1>
      <p className="text-sm text-mist">That film or page does not exist.</p>
      <ButtonLink href="/">Back home</ButtonLink>
    </main>
  );
}
