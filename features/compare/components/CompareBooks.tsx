"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Search, X, Trash2, GitCompareArrows } from "lucide-react";
import { searchBooks } from "@/api/bookApi";
import { getBookCoverUrl } from "@/features/books/utils/bookUtils";
import CompareBookButton from "./CompareBookButton";
import { useCompareBooks } from "@/features/compare/hooks/useCompareBooks";
import { useLibrary } from "@/features/library/hooks/useLibrary";
import EmptyState from "@/components/EmptyState";

export default function CompareBooks() {
    const [searchInput, setSearchInput] = useState("");
    const [submittedQuery, setSubmittedQuery] = useState("");
    const {books, isLoading: isCompareLoading, removeBook, clearBooks} = useCompareBooks();
    const { books: libraryBooks, addBook } = useLibrary();

    // Search books only after submitting 
    const {data, isLoading, isFetching, isError, error} = useQuery({
        queryKey: ["compareBookSearch", submittedQuery],
        queryFn: async () => {
            try{
                return await searchBooks({
                    query: submittedQuery,
                    searchType: "all",
                    page: 1,
                    limit: 10,
                });
            }catch(error){
                console.error("Compare book search failed:", error);
                throw error;
            }
        },
        enabled: submittedQuery.trim().length >= 2,
        staleTime: 5 * 60 * 1000,
        retry: false,
    });

    const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const query = searchInput.trim();
        if(query.length < 2){
            setSubmittedQuery("");
            return;
        }
        setSubmittedQuery(query);
    };

    const handleAddToLibrary = (book: (typeof books)[number]) => {
        addBook({
            id: book.key.split("/").filter(Boolean).pop() ?? book.key,
            title: book.title,
            authors: book.author_name ?? [],
            coverId: book.cover_i,
            firstPublishYear: book.first_publish_year,
            rating: book.ratings_average,
            ratingsCount: book.ratings_count,
            genres: book.subject ?? [],
        });
    };

    const getReadingStatus = (bookKey: string) => {
        const workId = bookKey.split("/").filter(Boolean).pop();
        const savedBook = libraryBooks.find((book) => book.id === workId);
        if (!savedBook) return "Not in library";
        return savedBook.status.replaceAll("-", " ");
    };

    const formatValue = (value?: string | number) => {
        return value !== undefined && value !== null && value !== ""
            ? value : "Not available";
    };

    const comparisonRows = [
        {
            label: "Author",
            value: (book: (typeof books)[number]) =>
                book.author_name?.join(", ") || "Not available",
        },
        {
            label: "Publication year",
            value: (book: (typeof books)[number]) =>
                formatValue(book.first_publish_year),
        },
        {
            label: "Genres / Subjects",
            value: (book: (typeof books)[number]) =>
                book.subject?.slice(0, 5).join(", ") || "Not available",
        },
        {
            label: "Rating",
            value: (book: (typeof books)[number]) =>
                book.ratings_average != null
                    ? `${book.ratings_average.toFixed(1)} / 5`
                    : "Not available",
        },
        {
            label: "Ratings count",
            value: (book: (typeof books)[number]) =>
                book.ratings_count?.toLocaleString() ?? "Not available",
        },
        {
            label: "Edition count",
            value: (book: (typeof books)[number]) =>
                formatValue(book.edition_count),
        },
        {
            label: "Languages",
            value: (book: (typeof books)[number]) =>
                book.language?.join(", ") || "Not available",
        },
        {
            label: "Pages",
            value: () => "Not available",
        },
        {
            label: "Reading status",
            value: (book: (typeof books)[number]) =>
                getReadingStatus(book.key),
        },
    ];

    const handleClearSearch = () => {
        setSearchInput("");
        setSubmittedQuery("");
    };

    return (
        <div className="space-y-8">
            {/* Page heading */}
            <div>
                <div className="flex items-center gap-3">
                    <h1 className="text-3xl font-bold text-primary-hover dark:text-olive-200">
                        Compare Books
                    </h1>
                </div>
                <p className="mt-2 text-sm text-olive-600 dark:text-olive-300">
                    Compare books side by side and choose your next read.
                </p>
            </div>

            {/* Search */}
            <section className="rounded-xl border border-olive-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
                <h2 className="mb-3 font-semibold text-primary dark:text-olive-200">
                    Find Books to Compare
                </h2>

                <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-olive-500 dark:text-olive-300" />
                        <input type="text" value={searchInput}
                            onChange={(event) => setSearchInput(event.target.value)}
                            placeholder="Search by book title or author..."
                            className="w-full rounded-lg border border-olive-300 bg-white py-3 pl-10 pr-10 text-sm text-primary outline-none focus:border-olive-500 focus:ring-2 focus:ring-olive-200 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-olive-400 dark:focus:ring-olive-900"/>
                        {searchInput && (
                            <button type="button" onClick={handleClearSearch}
                                aria-label="Clear search" title="Clear search"
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-olive-500 hover:text-primary cursor-pointer dark:text-slate-400 dark:hover:text-white">
                                <X size={18} />
                            </button>
                        )}
                    </div>

                    {searchInput && <button type="submit"
                        className="rounded-lg bg-olive-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-olive-600 dark:bg-olive-700 dark:hover:bg-olive-600">
                        Search
                    </button>}
                </form>

                <p className="mt-2 text-xs text-olive-500 dark:text-slate-400">
                    Select between 2 and 4 books to compare.
                </p>

                {/* Search results */}
                {submittedQuery && (
                    <div className="mt-5 space-y-3">
                        <h3 className="font-semibold text-primary dark:text-olive-200">
                            Search Results
                        </h3>

                        {(isLoading || isFetching) && (
                            <p className="text-sm text-olive-600 dark:text-olive-300">
                                Searching books...
                            </p>
                        )}

                        {isError && (
                            <p className="text-sm text-red-600 dark:text-red-400">
                                Failed to search books. Please try again.
                            </p>
                        )}

                        {!isLoading && !isFetching && !isError && data?.docs.length === 0 && (
                                <p className="text-sm text-olive-600 dark:text-olive-300">
                                    No books found.
                                </p>
                            )}

                        <div className="grid gap-3 sm:grid-cols-2">
                            {data?.docs.map((book) => (
                                <div key={book.key}
                                    className="flex items-center gap-3 rounded-lg border border-olive-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
                                    <div className="relative h-20 w-14 shrink-0 overflow-hidden rounded bg-olive-100 dark:bg-slate-700">
                                        <Image src={getBookCoverUrl(book.cover_i, "S")}
                                            alt={`${book.title} cover`} fill
                                            unoptimized className="object-cover"/>
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="line-clamp-2 text-sm font-semibold text-primary dark:text-olive-100">
                                            {book.title}
                                        </p>

                                        <p className="mt-1 line-clamp-1 text-xs text-olive-600 dark:text-olive-300">
                                            {book.author_name?.join(", ") || "Unknown author"}
                                        </p>

                                        <p className="mt-1 text-xs text-olive-500 dark:text-slate-400">
                                            {book.first_publish_year ?? "Year unavailable"}
                                        </p>
                                    </div>

                                    <CompareBookButton book={book} />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </section>

            {/* Selected books */}
            <section className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-xl font-bold text-primary dark:text-olive-200">
                            Selected Books
                        </h2>

                        <p className="mt-1 text-sm text-olive-600 dark:text-olive-300">
                            {books.length} of 4 books selected
                        </p>
                    </div>

                    {books.length > 0 && (
                        <button type="button" onClick={clearBooks}
                            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 cursor-pointer dark:text-red-400 dark:hover:bg-red-950">
                            <Trash2 size={16} />
                            Clear All
                        </button>
                    )}
                </div>

                {isCompareLoading ? (
                    <p className="text-sm text-olive-600 dark:text-olive-300">
                        Loading comparison...
                    </p>
                ) : books.length === 0 ? (
                        <EmptyState title={"No books selected"} 
                        description={"Search for books or use the compare button on a book card."}/>

                ) : (
                    <>
                        {/* Selected book cards */}
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {books.map((book) => (
                                <div key={book.key}
                                    className="relative rounded-xl border border-olive-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
                                    <button type="button" onClick={() => removeBook(book.key)}
                                        aria-label={`Remove ${book.title}`}
                                        title="Remove book"
                                        className="absolute right-2 top-2 z-10 rounded-full bg-olive-100 p-2 text-olive-700 hover:bg-red-100 hover:text-red-600 cursor-pointer dark:bg-slate-700 dark:text-olive-200 dark:hover:bg-red-950 dark:hover:text-red-400">
                                        <X size={16} />
                                    </button>

                                    <div className="relative mx-auto aspect-[2/3] w-28 overflow-hidden rounded-lg bg-olive-100 dark:bg-slate-800">
                                        <Image src={getBookCoverUrl(book.cover_i, "M")}
                                            alt={`${book.title} cover`} fill
                                            unoptimized className="object-cover"/>
                                    </div>
                                    <h3 className="mt-3 line-clamp-2 text-center text-sm font-semibold text-primary dark:text-olive-100">
                                        {book.title}
                                    </h3>
                                    <p className="mt-1 line-clamp-1 text-center text-xs text-olive-600 dark:text-olive-300">
                                        {book.author_name?.join(", ") || "Unknown author"}
                                    </p>
                                    <Link
                                        href={`/books/${book.key.split("/").filter(Boolean).pop()}`}
                                        className="mt-3 block text-center text-xs font-semibold text-olive-600 underline hover:text-primary dark:text-olive-300 dark:hover:text-white">
                                        View Details
                                    </Link>
                                </div>
                            ))}
                        </div>

                        {/* Comparison table */}
                        {books.length >= 2 && (
                            <div className="overflow-x-auto rounded-xl border border-olive-200 bg-white dark:border-slate-700 dark:bg-slate-900">
                                <table className="w-full min-w-[650px] border-collapse text-left text-sm">
                                    <thead>
                                        <tr className="bg-olive-100 dark:bg-slate-800">
                                            <th className="w-40 p-4 font-semibold text-primary dark:text-olive-100">
                                                Comparison
                                            </th>
                                            {books.map((book) => (
                                                <th key={book.key}
                                                    className="min-w-48 p-4 font-semibold text-primary dark:text-olive-100">
                                                    {book.title}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {comparisonRows.map((row) => (
                                            <tr key={row.label}
                                                className="border-t border-olive-200 dark:border-slate-700">
                                                <th className="bg-olive-50 p-4 font-medium text-primary dark:bg-slate-800 dark:text-olive-100">
                                                    {row.label}
                                                </th>

                                                {books.map((book) => (
                                                    <td key={book.key}
                                                        className="p-4 text-olive-700 dark:text-olive-300">
                                                        {row.value(book)}
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}

                                        <tr className="border-t border-olive-200 dark:border-slate-700">
                                            <th className="bg-olive-50 p-4 font-medium text-primary dark:bg-slate-800 dark:text-olive-100">
                                                My Library
                                            </th>

                                            {books.map((book) => {
                                                const workId = book.key.split("/")
                                                    .filter(Boolean).pop() ?? book.key;

                                                const isSaved = libraryBooks.some(
                                                    (item) => item.id === workId
                                                );

                                                return (
                                                    <td key={book.key} className="p-4">
                                                        <button type="button"
                                                            disabled={isSaved}
                                                            onClick={() =>
                                                                handleAddToLibrary(book)
                                                            } className="rounded-lg bg-olive-500 px-3 py-2 text-xs font-semibold text-white hover:bg-olive-600 cursor-pointer disabled:cursor-not-allowed disabled:bg-olive-200 disabled:text-olive-600 dark:bg-olive-700 dark:hover:bg-olive-600 dark:disabled:bg-slate-700 dark:disabled:text-slate-400">
                                                            {isSaved ? "Already in Library"
                                                                : "Add to My Library"}
                                                        </button>
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {books.length === 1 && (
                            <p className="rounded-lg bg-olive-100 p-4 text-sm text-olive-700 dark:bg-slate-800 dark:text-olive-300">
                                Add at least one more book to see the comparison.
                            </p>
                        )}
                    </>
                )}
            </section>
        </div>
    );
}