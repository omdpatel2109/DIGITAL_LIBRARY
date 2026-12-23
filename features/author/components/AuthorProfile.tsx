"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Heart, ExternalLink } from "lucide-react";
import Loader from "@/components/Loader";
import BookCard from "@/features/books/components/BookCard";
import { useAuthorDetails } from "@/features/author/hooks/useAuthorDetails";
import { useAuthorWorks } from "@/features/author/hooks/useAuthorWorks";
import ErrorMessage from "@/components/ErrorMessage";

interface AuthorProfileProps {
    authorId: string;
}
type SortOption = | "title-asc" | "title-desc" | "year-newest" | "year-oldest";
const FAVORITE_AUTHORS_KEY = "booknest-favorite-authors";
const BOOKS_PER_PAGE = 5;

export default function AuthorProfile({ authorId }: AuthorProfileProps) {
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState<SortOption>("title-asc");
    const [isFavorite, setIsFavorite] = useState(false);
    const [favoriteLoaded, setFavoriteLoaded] = useState(false);

    // Get author details
    const {data: author, isLoading: authorLoading, isError: authorError} = useAuthorDetails(authorId);

    // Calculate pagination offset
    const offset = (page - 1) * BOOKS_PER_PAGE;
    // Get author's books
    const {data: works, isLoading: worksLoading, isError: worksError,} = useAuthorWorks(authorId, BOOKS_PER_PAGE, offset);

    // Load favourite author IDs from localStorage
    useEffect(() => {
        try{
            const storedAuthors = localStorage.getItem(FAVORITE_AUTHORS_KEY);
            const favoriteIds: string[] = storedAuthors ? JSON.parse(storedAuthors) : [];

            setIsFavorite(favoriteIds.includes(authorId));
        }catch(error){
            console.error("Failed to load favorite authors:", error);
            setIsFavorite(false);
        }finally{
            setFavoriteLoaded(true);
        }
    }, [authorId]);

    // Add or remove author from favourites
    const handleToggleFavorite = () => {
        try{
            const storedAuthors = localStorage.getItem(FAVORITE_AUTHORS_KEY);
            const favoriteIds: string[] = storedAuthors ? JSON.parse(storedAuthors) : [];

            const updatedIds = isFavorite ? favoriteIds.filter((id) => id !== authorId)
                : [...new Set([...favoriteIds, authorId])];

            localStorage.setItem(FAVORITE_AUTHORS_KEY, JSON.stringify(updatedIds));
            setIsFavorite(!isFavorite);
        }catch(error){
            console.error("Failed to update favorite authors:", error);
        }
    };

    // Normalize author biography
    const biography = typeof author?.bio === "string" ? author.bio : author?.bio?.value;

    // Filter and sort author's books
    const filteredWorks = useMemo(() => {
        const entries = works?.entries ?? [];
        const filtered = entries.filter((work) =>
            work.title.toLowerCase().includes(search.trim().toLowerCase())
        );

        return [...filtered].sort((a, b) => {
            switch(sort){
                case "title-desc":
                    return b.title.localeCompare(a.title);
                case "year-newest":
                    return (
                        (b.first_publish_year ?? 0) -
                        (a.first_publish_year ?? 0)
                    );
                case "year-oldest":
                    return (
                        (a.first_publish_year ?? Infinity) -
                        (b.first_publish_year ?? Infinity)
                    );
                default:
                    return a.title.localeCompare(b.title);
            }
        });
    }, [works?.entries, search, sort]);

    // Calculate total pages
    const totalPages = Math.ceil((works?.size ?? 0) / BOOKS_PER_PAGE);

    // Loading state
    if(authorLoading){
        return <Loader />;
    }

    // Error state
    if(authorError || !author){
        return (
            <div className="rounded-xl bg-white p-8 text-center dark:bg-slate-900">
                <ErrorMessage message="Failed to load author information."/>
                <Link href="/explore" className="mt-4 inline-block text-primary hover:underline">
                    Back to Explore
                </Link>
            </div>
        );
    }

    // Author image
    const authorPhoto = author.photos?.[0];

    const authorImageUrl = authorPhoto ? `https://covers.openlibrary.org/a/id/${authorPhoto}-L.jpg` : null;

    return (
        <div className="space-y-5">

            {/* Back link */}
            <Link href="/explore"
                className="inline-flex items-center gap-2 text-primary hover:underline">
                <ArrowLeft size={18} />
                Back to Explore
            </Link>

            {/* Author information */}
            <section className="rounded-xl border border-olive-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-8">
                <div className="flex flex-col gap-6 sm:flex-row">

                    {/* Author image */}
                    <div className="relative h-48 w-40 shrink-0 overflow-hidden rounded-xl bg-olive-100">
                        {authorImageUrl ? (
                            <img src={authorImageUrl} alt={`${author.name} portrait`}
                                className="h-full w-full object-cover"/>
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

                            {/* Favourite author button */}
                            <button type="button" onClick={handleToggleFavorite}
                                disabled={!favoriteLoaded}
                                aria-label={ isFavorite ? "Remove author from favourites"
                                    : "Add author to favourites"}
                                className="flex items-center gap-2 rounded-lg border border-olive-300 px-4 py-2 text-sm font-medium text-olive-700 transition hover:bg-olive-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:text-white dark:hover:bg-slate-800">
                                <Heart size={18} className={ isFavorite ? "fill-red-500 text-red-500" : ""}/>

                                {isFavorite ? "Favourited" : "Add to Favourites"}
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

                        {/* External author links */}
                        {author.links && author.links.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-3">
                                {author.links.slice(0, 4).map((link, index) => (
                                    <a key={`${link.url}-${index}`} href={link.url}
                                        target="_blank" rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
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
                        {biography?.trim() ? biography : "Biography is not available for this author."}
                    </p>

                </div>
            </section>

            {/* Author's books */}
            <section>
                {/* Section heading */}
                <div className="mb-5">
                    <h2 className="text-2xl font-bold text-olive-800 dark:text-white">
                        Books by {author.name}
                    </h2>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        {works?.size ?? 0} works available
                    </p>
                </div>

                {/* Search and sorting */}
                <div className="mb-6 flex flex-col gap-3 sm:flex-row">
                    <input type="text" value={search}
                        onChange={(event) => {
                            setSearch(event.target.value);
                            setPage(1);
                        }}
                        placeholder="Search author's books..."
                        className="w-full rounded-lg border border-olive-300 bg-white px-4 py-2 text-sm outline-none focus:border-olive-600 dark:border-slate-600 dark:bg-slate-900 dark:text-white"/>

                    <select value={sort} onChange={(event) => {
                            setSort(event.target.value as SortOption);
                            setPage(1);
                        }}
                        className="rounded-lg border border-olive-300 bg-white px-4 py-2 text-sm dark:border-slate-600 dark:bg-slate-900 dark:text-white">
                        <option value="title-asc">Title: A to Z</option>
                        <option value="title-desc">Title: Z to A</option>
                        <option value="year-newest">Newest first</option>
                        <option value="year-oldest">Oldest first</option>
                    </select>
                </div>

                {/* Books loading and error states */}
                {worksLoading ? (
                    <Loader />
                ) : worksError ? (
                    <p className="rounded-lg bg-white p-6 text-center text-red-600 dark:bg-slate-900">
                        Failed to load author's books.
                    </p>
                ) : filteredWorks.length === 0 ? (
                    <p className="rounded-lg bg-white p-6 text-center text-gray-500 dark:bg-slate-900 dark:text-gray-400">
                        No books found.
                    </p>
                ) : (

                    /* Reusable BookCard component */
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">

                        {filteredWorks.map((work) => (
                            <BookCard
                                key={work.key}
                                id={work.key}
                                title={work.title}
                                authors={[author.name]}
                                coverId={work.cover_id}
                                year={work.first_publish_year}
                                viewMode="grid"
                            />
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">

                        <button type="button" onClick={() =>
                                setPage((current) => current - 1)
                            } disabled={page === 1 || worksLoading}
                            className="rounded-lg border border-olive-300 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:text-white cursor-pointer ">
                            Previous
                        </button>
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                            Page {page} of {totalPages}
                        </span>
                        <button type="button" onClick={() =>
                                setPage((current) => current + 1)
                            } disabled={page >= totalPages || worksLoading}
                            className="rounded-lg border border-olive-300 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:text-white cursor-pointer">
                            Next
                        </button>
                    </div>
                )}
            </section>
        </div>
    );
}