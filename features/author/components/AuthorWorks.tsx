"use client";
import Loader from "@/components/Loader";
import BookCard from "@/features/books/components/BookCard";
import type { AuthorWork } from "@/features/author/types/authorType";

export type SortOption = | "title-asc" | "title-desc" | "year-newest" | "year-oldest";

interface AuthorWorksProps {
    authorName: string;
    totalWorks: number;
    works: AuthorWork[];
    isLoading: boolean;
    isError: boolean;
    search: string;
    onSearchChange: (value: string) => void;
    sort: SortOption;
    onSortChange: (value: SortOption) => void;
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export default function AuthorWorks({authorName, totalWorks, works, isLoading, isError, search,onSearchChange, sort, onSortChange, page, totalPages, onPageChange}: AuthorWorksProps) {
    return (
        <section>
            {/* Section heading */}
            <div className="mb-5">
                <h2 className="text-2xl font-bold text-olive-800 dark:text-white">
                    Books by {authorName}
                </h2>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    {totalWorks} works available
                </p>
            </div>

            {/* Search and sorting */}
            <div className="mb-6 flex justify-between sm:flex-row">
                <input type="text" value={search} onChange={(event) =>
                        onSearchChange(event.target.value)
                    } placeholder="Search author's books..."
                    className="w-[500px] rounded-lg border border-olive-300 bg-white px-4 py-2 text-sm outline-none focus:border-olive-600 dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-olive-400"/>
                <select value={sort} onChange={(event) =>
                        onSortChange(event.target.value as SortOption)
                    } className="rounded-lg border border-olive-300 bg-white px-4 py-2 text-sm dark:border-slate-600 dark:bg-slate-900 dark:text-white">
                    <option value="title-asc" className="dark:bg-slate-800">Title: A to Z</option>
                    <option value="title-desc" className="dark:bg-slate-800">Title: Z to A</option>
                    <option value="year-newest" className="dark:bg-slate-800">Newest first</option>
                    <option value="year-oldest" className="dark:bg-slate-800">Oldest first</option>
                </select>
            </div>

            {/* Loading, error, empty and books states */}
            {isLoading ? ( <Loader /> ) : isError ? (
                <p className="rounded-lg bg-white p-6 text-center text-red-600 dark:bg-slate-900 dark:text-red-400">
                    Failed to load author's books.
                </p>
            ) : works.length === 0 ? (
                <p className="rounded-lg bg-white p-6 text-center text-gray-500 dark:bg-slate-900 dark:text-gray-400">
                    No books found.
                </p>
            ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                    {works.map((work) => (
                        <BookCard
                            key={work.key}
                            id={work.key}
                            title={work.title}
                            authors={[authorName]}
                            coverId={work.cover_id ?? work.covers?.[0]}
                            year={work.first_publish_year}
                            viewMode="grid"
                            rating={work.rating}
                            ratingsCount={work.ratingsCount}
                        />
                    ))}
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                    <button
                        type="button"
                        onClick={() => onPageChange(page - 1)}
                        disabled={page === 1 || isLoading}
                        className="cursor-pointer rounded-lg border border-olive-300 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:text-white dark:hover:bg-slate-800"
                    >
                        Previous
                    </button>

                    <span className="text-sm text-gray-600 dark:text-gray-300">
                        Page {page} of {totalPages}
                    </span>

                    <button
                        type="button"
                        onClick={() => onPageChange(page + 1)}
                        disabled={page >= totalPages || isLoading}
                        className="cursor-pointer rounded-lg border border-olive-300 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:text-white dark:hover:bg-slate-800"
                    >
                        Next
                    </button>
                </div>
            )}
        </section>
    );
}