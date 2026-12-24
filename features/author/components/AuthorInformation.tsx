"use client";

import { ExternalLink, Heart } from "lucide-react";
import type { Author } from "@/features/author/types/authorType";

interface AuthorInformationProps {
    author: Author;
    isFavorite: boolean;
    favoriteLoaded: boolean;
    onToggleFavorite: () => void;
}

export default function AuthorInformation({
    author,
    isFavorite,
    favoriteLoaded,
    onToggleFavorite,
}: AuthorInformationProps) {
    const authorPhoto = author.photos?.[0];

    const authorImageUrl = authorPhoto
        ? `https://covers.openlibrary.org/a/id/${authorPhoto}-L.jpg`
        : null;

    const biography =
        typeof author.bio === "string"
            ? author.bio
            : author.bio?.value;

    return (
        <section className="rounded-xl border border-olive-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row">
                {/* Author image */}
                <div className="relative h-48 w-40 shrink-0 overflow-hidden rounded-xl bg-olive-100">
                    {authorImageUrl ? (
                        <img
                            src={authorImageUrl}
                            alt={`${author.name} portrait`}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center text-5xl font-bold text-olive-600">
                            {author.name.charAt(0)}
                        </div>
                    )}
                </div>

                {/* Author details */}
                <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                            <h1 className="text-3xl font-bold text-olive-800 dark:text-white">
                                {author.name}
                            </h1>

                            {author.personal_name && (
                                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    {author.personal_name}
                                </p>
                            )}
                        </div>

                        {/* Favourite button */}
                        <button
                            type="button"
                            onClick={onToggleFavorite}
                            disabled={!favoriteLoaded}
                            aria-label={
                                isFavorite
                                    ? "Remove author from favourites"
                                    : "Add author to favourites"
                            }
                            className="flex cursor-pointer items-center gap-2 rounded-lg border border-olive-300 px-4 py-2 text-sm font-medium text-olive-700 transition hover:bg-olive-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:text-white dark:hover:bg-slate-800"
                        >
                            <Heart
                                size={18}
                                className={
                                    isFavorite
                                        ? "fill-red-500 text-red-500"
                                        : ""
                                }
                            />

                            {isFavorite
                                ? "Favourited"
                                : "Add to Favourites"}
                        </button>
                    </div>

                    {/* Birth and death dates */}
                    <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                        {author.birth_date && (
                            <p>
                                <span className="font-medium text-olive-800 dark:text-white">
                                    Born:
                                </span>{" "}
                                {author.birth_date}
                            </p>
                        )}

                        {author.death_date && (
                            <p>
                                <span className="font-medium text-olive-800 dark:text-white">
                                    Died:
                                </span>{" "}
                                {author.death_date}
                            </p>
                        )}
                    </div>

                    {/* External links */}
                    {author.links && author.links.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-3">
                            {author.links.slice(0, 4).map((link, index) => (
                                <a
                                    key={`${link.url}-${index}`}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                                >
                                    {link.title ?? "External link"}
                                    <ExternalLink size={14} />
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Biography */}
            <div className="mt-8 border-t border-olive-200 pt-6 dark:border-slate-700">
                <h2 className="text-xl font-semibold text-olive-800 dark:text-white">
                    Biography
                </h2>

                <p className="mt-3 whitespace-pre-line leading-7 text-gray-600 dark:text-gray-300">
                    {biography?.trim()
                        ? biography
                        : "Biography is not available for this author."}
                </p>
            </div>
        </section>
    );
}
