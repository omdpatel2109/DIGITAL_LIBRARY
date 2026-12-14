"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useBooks } from "@/features/books/hooks/useBooks";
import BookCard from "@/features/books/components/BookCard";
import Loader from "@/components/Loader";
import ErrorMessage from "@/components/ErrorMessage";

const BOOKS_PER_PAGE = 20;

export default function ExplorePage() {
    const [input, setInput] = useState("");
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);

    const {
        data,
        isLoading,
        isFetching,
        isError,
        error,
    } = useBooks(search, page, BOOKS_PER_PAGE);

    // Handle book search
    function handleSearch(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const trimmedSearch = input.trim();

        if (!trimmedSearch) {
            return;
        }

        setPage(1);
        setSearch(trimmedSearch);
    }

    // Calculate total pages
    const totalPages = data
        ? Math.ceil(data.numFound / BOOKS_PER_PAGE)
        : 0;

    return (
        <div className="space-y-7">
            {/* Page Heading */}
            <section>
                <h1 className="text-3xl font-bold text-olive-800">
                    Explore Books
                </h1>

                <p className="mt-2 text-olive-600">
                    Search and discover your next favourite book.
                </p>
            </section>

            {/* Search Form */}
            <form
                onSubmit={handleSearch}
                className="flex flex-col gap-3 sm:flex-row"
            >
                <div className="relative flex-1">
                    <Search
                        size={20}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-olive-500"
                    />

                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Search books, authors, or keywords..."
                        className="w-full rounded-lg border border-olive-300 bg-white py-3 pl-10 pr-4 text-sm text-olive-800 outline-none focus:border-olive-600 focus:ring-2 focus:ring-olive-500/20"
                    />
                </div>

                <button
                    type="submit"
                    disabled={!input.trim()}
                    className="rounded-lg bg-olive-700 px-6 py-3 text-sm font-medium text-white hover:bg-olive-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    Search
                </button>
            </form>

            {/* Search Results */}
            {search && (
                <section>
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-xl font-semibold text-olive-800">
                            Results for "{search}"
                        </h2>

                        {data && (
                            <p className="text-sm text-olive-600">
                                {data.numFound.toLocaleString()} books found
                            </p>
                        )}
                    </div>

                    {isLoading && (
                        <div className="flex justify-center py-12">
                            <Loader />
                        </div>
                    )}

                    {isFetching && !isLoading && (
                        <p className="mb-3 text-sm text-olive-600">
                            Updating results...
                        </p>
                    )}

                    {isError && (
                        <ErrorMessage message={error.message} />
                    )}

                    {!isLoading &&
                        !isError &&
                        data?.docs.length === 0 && (
                            <p className="py-10 text-center text-olive-600">
                                No books found. Try another search.
                            </p>
                        )}

                    {data?.docs && data.docs.length > 0 && (
                        <>
                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                                {data.docs.map((book) => {
                                    const workId =
                                        book.key.split("/").pop() ?? "";

                                    return (
                                        <BookCard
                                            key={book.key}
                                            id={workId}
                                            title={book.title}
                                            authors={book.author_name}
                                            coverId={book.cover_i}
                                            year={book.first_publish_year}
                                        />
                                    );
                                })}
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="mt-8 flex items-center justify-center gap-4">
                                    <button
                                        type="button"
                                        disabled={page === 1 || isFetching}
                                        onClick={() => setPage((p) => p - 1)}
                                        className="rounded-lg border border-olive-300 px-4 py-2 text-sm text-olive-700 hover:bg-olive-100 disabled:opacity-50"
                                    >
                                        Previous
                                    </button>

                                    <span className="text-sm text-olive-700">
                                        Page {page} of {totalPages}
                                    </span>

                                    <button
                                        type="button"
                                        disabled={
                                            page >= totalPages || isFetching
                                        }
                                        onClick={() => setPage((p) => p + 1)}
                                        className="rounded-lg border border-olive-300 px-4 py-2 text-sm text-olive-700 hover:bg-olive-100 disabled:opacity-50"
                                    >
                                        Next
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </section>
            )}

            {/* Initial Empty State */}
            {!search && (
                <div className="rounded-xl border border-dashed border-olive-300 bg-olive-100/50 py-16 text-center">
                    <Search
                        size={36}
                        className="mx-auto mb-3 text-olive-500"
                    />

                    <h2 className="text-lg font-semibold text-olive-800">
                        Find your next favourite book
                    </h2>

                    <p className="mt-2 text-sm text-olive-600">
                        Enter a book title, author, or keyword to get started.
                    </p>
                </div>
            )}
        </div>
    );
}