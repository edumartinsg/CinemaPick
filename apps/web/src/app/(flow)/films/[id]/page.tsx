import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackButton } from "@/components/nav/back-button";
import { CountryFlag } from "@/components/ui/flag";
import { Poster } from "@/components/ui/poster";
import { SAMPLE_FILMS, findFilm } from "@/data/sample-films";
import { reasonFor } from "@/data/sample-engine";
import { FilmActions } from "@/features/film/film-actions";

type PageProps = { params: Promise<{ id: string }> };

/** Film pages for known ids are built ahead of time, so the first visit is as fast as the second. */
export function generateStaticParams() {
  return SAMPLE_FILMS.map((film) => ({ id: film.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const film = findFilm((await params).id);
  return { title: film?.title ?? "Film not found" };
}

export default async function FilmPage({ params }: PageProps) {
  const film = findFilm((await params).id);
  if (!film) notFound();

  const reason = reasonFor(film.id);

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex h-52 items-start bg-linear-to-br from-brand-deep to-plum p-5">
        <BackButton />
      </div>

      <div className="-mt-14 flex items-end gap-3.5 px-5">
        <Poster title={film.title} className="h-[146px] w-[100px] flex-none border-[3px] border-night" />
        <div className="flex flex-col gap-1 pb-1">
          <h1 className="text-2xl font-extrabold">{film.title}</h1>
          <span className="text-[13px] text-mist">
            {film.year} ·{" "}
            <span className="inline-flex items-center gap-1.5 align-middle">
              <CountryFlag country={film.country} className="h-3 w-4" />
              {film.country}
            </span>{" "}
            · {film.runtimeMinutes} min
          </span>
          <span className="text-[13px] text-mist">Dir. {film.director}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <p className="text-sm leading-relaxed text-mist">
          The synopsis comes from TMDB once the catalogue is connected.
        </p>

        {reason && (
          <section
            aria-labelledby="why-title"
            className="flex flex-col gap-1.5 rounded-xl border border-line bg-plum p-3.5"
          >
            <h2 id="why-title" className="text-xs font-bold text-mist">
              WHY IT IS HERE
            </h2>
            <p className="text-sm leading-snug">{reason}</p>
          </section>
        )}

        <FilmActions filmTitle={film.title} />
      </div>
    </div>
  );
}
