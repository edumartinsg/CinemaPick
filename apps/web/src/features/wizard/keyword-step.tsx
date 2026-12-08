"use client";

import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { WIZARD_LIMIT } from "@/data/sample-options";

interface KeywordStepProps {
  keywords: readonly string[];
  onChange: (keywords: string[]) => void;
}

const MAX_KEYWORD_LENGTH = 24;

/**
 * Collects a few free text words describing the feeling the user wants.
 * Length is capped so a pasted paragraph cannot reach the semantic search or the LLM later.
 */
export function KeywordStep({ keywords, onChange }: KeywordStepProps) {
  const inputId = useId();
  const [draft, setDraft] = useState("");
  const atLimit = keywords.length >= WIZARD_LIMIT;

  function add(event: FormEvent) {
    event.preventDefault();
    const word = draft.trim().toLowerCase().slice(0, MAX_KEYWORD_LENGTH);
    if (!word || atLimit || keywords.includes(word)) return;
    onChange([...keywords, word]);
    setDraft("");
  }

  return (
    <div className="flex flex-col gap-3">
      <ul className="flex flex-wrap gap-2">
        {keywords.map((word) => (
          <li key={word} className="flex items-center gap-1.5">
            <Chip strong>{word}</Chip>
            <button
              type="button"
              aria-label={`Remove ${word}`}
              onClick={() => onChange(keywords.filter((item) => item !== word))}
              className="min-h-11 min-w-11 text-xs text-mist"
            >
              x
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={add} className="flex gap-2">
        <label htmlFor={inputId} className="sr-only">
          Add a keyword
        </label>
        <input
          id={inputId}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          disabled={atLimit}
          maxLength={MAX_KEYWORD_LENGTH}
          placeholder={atLimit ? "Keyword limit reached" : "slow, rainy, quiet"}
          className="min-h-12 flex-1 rounded-xl border border-line bg-plum px-3.5 text-[15px] disabled:opacity-60"
        />
        <Button type="submit" variant="secondary" disabled={atLimit || draft.trim() === ""}>
          Add
        </Button>
      </form>
    </div>
  );
}
