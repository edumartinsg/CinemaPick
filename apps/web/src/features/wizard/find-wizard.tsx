"use client";

import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { COUNTRIES, DECADES, GENRES, WIZARD_LIMIT } from "@/data/sample-options";
import { EMPTY_SELECTION, toQueryEntries, toggleWithLimit, type WizardSelection } from "@cinemapick/core";
import { KeywordStep } from "./keyword-step";
import { CountryFlag } from "@/components/ui/flag";
import { OptionStep } from "./option-step";
import { SimilarFilmsStep } from "./similar-films-step";

interface StepDefinition {
  readonly id: keyof WizardSelection;
  readonly title: string;
  readonly hint: string;
  readonly render: (selection: WizardSelection, update: (next: Partial<WizardSelection>) => void) => ReactNode;
}

const COUNTRY_NAMES = COUNTRIES.map((country) => country.name);

/**
 * The ordered questions of the wizard.
 * Steps are data, so adding a question means adding an entry here and nothing in the
 * navigation code needs to change.
 */
const STEPS: readonly StepDefinition[] = [
  {
    id: "genres",
    title: "What are you in the mood for?",
    hint: `Pick up to ${WIZARD_LIMIT} genres.`,
    render: (selection, update) => (
      <OptionStep
        options={GENRES}
        selected={selection.genres}
        onToggle={(value) =>
          update({
            genres: toggleWithLimit(selection.genres, value, WIZARD_LIMIT),
          })
        }
      />
    ),
  },
  {
    id: "decades",
    title: "Which decades?",
    hint: `Pick up to ${WIZARD_LIMIT} decades.`,
    render: (selection, update) => (
      <OptionStep
        options={DECADES}
        selected={selection.decades}
        onToggle={(value) =>
          update({
            decades: toggleWithLimit(selection.decades, value, WIZARD_LIMIT),
          })
        }
      />
    ),
  },
  {
    id: "keywords",
    title: "Describe the feeling",
    hint: `Up to ${WIZARD_LIMIT} keywords. Anything goes.`,
    render: (selection, update) => (
      <KeywordStep keywords={selection.keywords} onChange={(keywords) => update({ keywords })} />
    ),
  },
  {
    id: "similar",
    title: "Something like...",
    hint: `Up to ${WIZARD_LIMIT} films you want it to feel close to.`,
    render: (selection, update) => (
      <SimilarFilmsStep
        selectedIds={selection.similar}
        onToggle={(filmId) =>
          update({
            similar: toggleWithLimit(selection.similar, filmId, WIZARD_LIMIT),
          })
        }
      />
    ),
  },
  {
    id: "countries",
    title: "Which countries?",
    hint: `Pick up to ${WIZARD_LIMIT} countries.`,
    render: (selection, update) => (
      <OptionStep
        options={COUNTRY_NAMES}
        selected={selection.countries}
        renderLabel={(name) => (
          <span className="inline-flex items-center gap-1.5">
            <CountryFlag country={name} className="h-3.5 w-5" />
            {name}
          </span>
        )}
        onToggle={(value) =>
          update({
            countries: toggleWithLimit(selection.countries, value, WIZARD_LIMIT),
          })
        }
      />
    ),
  },
];

/**
 * Walks the user through the question flow and then opens the results.
 * Every step is optional and a "show my picks now" shortcut is always visible,
 * because a long form is the fastest way to lose someone who only wants a film tonight.
 */
export function FindWizard() {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(0);
  const [selection, setSelection] = useState<WizardSelection>(EMPTY_SELECTION);

  const step = STEPS[stepIndex];
  const isLast = stepIndex === STEPS.length - 1;
  if (!step) return null;

  function update(next: Partial<WizardSelection>) {
    setSelection((current) => ({ ...current, ...next }));
  }

  function showResults() {
    const query = new URLSearchParams(toQueryEntries(selection)).toString();
    router.push(query ? `/results?${query}` : "/results");
  }

  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-5 p-5">
      <div className="flex items-center justify-between text-sm">
        <Link href="/" className="inline-flex min-h-11 items-center">
          Close
        </Link>
        <button
          type="button"
          onClick={isLast ? showResults : () => setStepIndex(stepIndex + 1)}
          className="min-h-11 underline"
        >
          Skip
        </button>
      </div>

      <div
        className="flex gap-1.5"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={STEPS.length}
        aria-valuenow={stepIndex + 1}
        aria-label="Wizard progress"
      >
        {STEPS.map((item, index) => (
          <span key={item.id} className={`h-1 flex-1 rounded-full ${index <= stepIndex ? "bg-brand" : "bg-line"}`} />
        ))}
      </div>

      <header className="flex flex-col gap-1.5">
        <span className="text-[13px] text-mist">
          Step {stepIndex + 1} of {STEPS.length}
        </span>
        <h1 className="text-[28px] leading-tight font-extrabold">{step.title}</h1>
        <p className="text-sm text-mist">
          {step.hint} {selection[step.id].length} selected.
        </p>
      </header>

      <div>{step.render(selection, update)}</div>

      <div className="mt-auto flex flex-col gap-3 pt-2">
        <div className="flex gap-2.5">
          {stepIndex > 0 && (
            <Button variant="secondary" onClick={() => setStepIndex(stepIndex - 1)}>
              Back
            </Button>
          )}
          <Button className="flex-1 py-4 text-base" onClick={isLast ? showResults : () => setStepIndex(stepIndex + 1)}>
            {isLast ? "Show my picks" : "Next"}
          </Button>
        </div>
        {!isLast && (
          <button type="button" onClick={showResults} className="min-h-11 text-sm underline">
            Show my picks now
          </button>
        )}
      </div>
    </div>
  );
}
