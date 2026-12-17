"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Croissant, Cross, Search, SlidersHorizontal } from "lucide-react";
import { useBooks } from "@/features/books/hooks/useBooks";
import BookCard from "@/features/books/components/BookCard";
import Loader from "@/components/Loader";
import ErrorMessage from "@/components/ErrorMessage";
import type {BookSearchType, BookSortOption} from "@/features/books/types/bookType";
import { Grid2X2, List, X, Clock } from "lucide-react";
import {getRecentSearches, saveRecentSearch, clearRecentSearches} from "@/features/explore/utils/recentSearchStorage";

const BOOKS_PER_PAGE = 20;
const GENRES = ["fiction", "fantasy", "romance", "mystery", "science fiction", "history", "horror", "biography"];

const LANGUAGES = [
    { label: "English", value: "eng" },
    { label: "Hindi", value: "hin" },
    { label: "Gujarati", value: "guj" },
    { label: "French", value: "fre" },
    { label: "Spanish", value: "spa" },
    { label: "German", value: "ger" },
];

export default function Explore() {
    const router = useRouter();
    const searchParams = useSearchParams();

    // Read initial values from URL
    const initialQuery = searchParams.get("q") ?? "";
    const [input, setInput] = useState(initialQuery);
    const [search, setSearch] = useState(initialQuery);
    const [searchType, setSearchType] = useState<BookSearchType>(
        (searchParams.get("type") as BookSearchType) ?? "all"
    );

    const [genre, setGenre] = useState(searchParams.get("genre") ?? "");
    const [language, setLanguage] = useState(searchParams.get("language") ?? "");
    const [yearFrom, setYearFrom] = useState(searchParams.get("yearFrom") ?? "");
    const [yearTo, setYearTo] = useState(searchParams.get("yearTo") ?? "");

    const [sort, setSort] = useState<BookSortOption>(
        (searchParams.get("sort") as BookSortOption) ?? "relevance"
    );

    const [page, setPage] = useState(Number(searchParams.get("page")) || 1);

    // Search books
    const { data, isLoading, isFetching, isError, error } = useBooks({query: search, searchType,
        genre, language, yearFrom: yearFrom ? Number(yearFrom) : undefined,
        yearTo: yearTo ? Number(yearTo) : undefined, sort, page, limit: BOOKS_PER_PAGE,
    });

    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [recentSearches, setRecentSearches] = useState<string[]>([]);
    // Load recent searches from localStorage
    useEffect(() => {
        setRecentSearches(getRecentSearches());
    }, []);

    // Update URL when search options change
    useEffect(() => {
        if (!search) return;

        const params = new URLSearchParams();
        params.set("q", search);
        params.set("type", searchType);

        if (genre) params.set("genre", genre);
        if (language) params.set("language", language);
        if (yearFrom) params.set("yearFrom", yearFrom);
        if (yearTo) params.set("yearTo", yearTo);
        if (sort !== "relevance") params.set("sort", sort);
        if (page > 1) params.set("page", String(page));

        router.replace(`/explore?${params.toString()}`, { scroll: false, });
    }, [ search, searchType, genre, language, yearFrom, yearTo, sort, page, router]);

    // Handle search
    function handleSearch(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const trimmedSearch = input.trim();
        if (!trimmedSearch) return;
        setPage(1);
        setSearch(trimmedSearch);
        // Save recent search in localStorage
        const updatedSearches = saveRecentSearch(trimmedSearch);
        setRecentSearches(updatedSearches);
    }

    // Clear all filters
    function handleClearFilters() {
        setGenre("");
        setLanguage("");
        setYearFrom("");
        setYearTo("");
        setSort("relevance");
        setSearch("");
        setPage(1);
    }

    // Calculate total pages
    const totalPages = data ? Math.ceil(data.numFound / BOOKS_PER_PAGE) : 0;

    return (
        <div className="space-y-5">
            {/* Page Heading */}
            <section>
                <h1 className="text-3xl font-bold text-primary">
                    Explore Books
                </h1>

                <p className="mt-2 text-olive-600">
                    Search and discover your next favourite book.
                </p>
            </section>

            {/* Search Form */}
            <form onSubmit={handleSearch} className="space-y-4">
                <div className="flex justify-between">
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <div className="relative w-[500px]">
                            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-olive-500"/>

                            <input type="text" value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Search books, authors, ISBN..."
                                className="w-full rounded-lg border border-olive-300 bg-white py-2 pl-10 pr-4 text-sm text-primary outline-none focus:border-olive-600 focus:ring-2 focus:ring-olive-500/20"/>
                        </div>

                        <button type="submit" disabled={!input.trim()}
                            className="cursor-pointer rounded-lg bg-primary px-6 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50">
                            Search
                        </button>
                    </div>
                    {/* View Mode */}
                    <div className="flex justify-end gap-2">
                        <div className="flex justify-between gap-1 border p-0.5 rounded-lg border-olive-400">
                            <button type="button" onClick={() => setViewMode("grid")}
                                aria-label="Grid view"
                                aria-pressed={viewMode === "grid"}
                                className={`rounded-lg border py-1 px-1.5 cursor-pointer ${
                                    viewMode === "grid" ? "border-primary bg-primary text-white"
                                        : "border-olive-100 text-primary hover:bg-olive-100"}`}>
                                <Grid2X2 size={17} />
                            </button>

                            <button type="button" onClick={() => setViewMode("list")}
                                aria-label="List view"
                                aria-pressed={viewMode === "list"}
                                className={`rounded-lg border py-1 px-1.5 cursor-pointer ${
                                    viewMode === "list" ? "border-primary bg-primary text-white"
                                        : "border-olive-100 text-primary hover:bg-olive-100"}`}>
                                <List size={17} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Search Type */}
                <div className="flex flex-wrap gap-3">
                    <select value={searchType} onChange={(e) => {
                            setSearchType(e.target.value as BookSearchType);
                            setPage(1);
                        }} className="rounded-lg border border-olive-300 bg-white px-3 py-2 text-sm">
                        <option value="all">All fields</option>
                        <option value="title">Title</option>
                        <option value="author">Author</option>
                        <option value="isbn">ISBN</option>
                    </select>

                    {/* Genre */}
                    <select value={genre}
                        onChange={(e) => {
                            setGenre(e.target.value);
                            setPage(1);
                        }}
                        className="rounded-lg border border-olive-300 bg-white px-3 py-2 text-sm">
                        <option value="">All genres</option>

                        {GENRES.map((item) => (
                            <option key={item} value={item}>
                                {item.charAt(0).toUpperCase() + item.slice(1)}
                            </option>
                        ))}
                    </select>

                    {/* Language */}
                    <select value={language}
                        onChange={(e) => {
                            setLanguage(e.target.value);
                            setPage(1);
                        }}
                        className="rounded-lg border border-olive-300 bg-white px-3 py-2 text-sm"
                    >
                        <option value="">All languages</option>

                        {LANGUAGES.map((item) => (
                            <option key={item.value} value={item.value}>
                                {item.label}
                            </option>
                        ))}
                    </select>

                    {/* Publication Year */}
                    <input type="number" placeholder="From year"
                        value={yearFrom}
                        onChange={(e) => {
                            setYearFrom(e.target.value);
                            setPage(1);
                        }}
                        className="w-28 rounded-lg border border-olive-300 px-3 py-2 text-sm"/>

                    <input type="number" placeholder="To year" value={yearTo}
                        onChange={(e) => {
                            setYearTo(e.target.value);
                            setPage(1);
                        }}
                        className="w-28 rounded-lg border border-olive-300 px-3 py-2 text-sm"/>

                    {/* Sorting */}
                    <select value={sort} onChange={(e) => {
                            setSort(e.target.value as BookSortOption);
                            setPage(1);
                        }} className="rounded-lg border border-olive-300 bg-white px-3 py-2 text-sm">
                        <option value="relevance">Relevance</option>
                        <option value="rating">Highest rated</option>
                        <option value="newest">Newest first</option>
                        <option value="oldest">Oldest first</option>
                    </select>

                    {(search !== "" && (genre || language || yearFrom || yearTo || sort !== "relevance")) && (
                        <button type="button" onClick={handleClearFilters}
                            className="inline-flex cursor-pointer items-center gap-0.5  py-1 text-sm font-medium text-red-600 hover:underline">
                            <X className="h-4 w-4 "/><span>Clear Filters</span>
                        </button>
                    )}
                </div>
            </form>

            {/* Recent Searches */}
            {recentSearches.length > 0 && (
                <section>
                    <div className="mb-2 flex items-center justify-between">
                        <h2 className="flex items-center gap-2 text-sm font-semibold text-primary">
                            <Clock size={16} />
                            Recent Searches
                        </h2>

                        <button type="button" onClick={() => {
                                clearRecentSearches();
                                setRecentSearches([]);
                            }} className="text-sm text-red-600 hover:underline cursor-pointer">
                            Clear history
                        </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {recentSearches.map((item) => (
                            <button key={item} type="button" onClick={() => {
                                    setInput(item);
                                    setSearch(item);
                                    setPage(1);
                                }} className="inline-flex items-center gap-2 rounded-full border border-olive-300 bg-white px-2 py-1 text-sm text-primary hover:bg-olive-100 cursor-pointer">
                                <Clock size={13} />
                                {item}
                            </button>
                        ))}
                    </div>
                </section>
            )}

            {/* Search Results */}
            {search && (
                <section>
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-xl font-semibold text-primary-hover">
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

                    {!isLoading && !isError && data?.docs.length === 0 && (
                        <p className="py-10 text-center text-olive-600">
                            No books found. Try another search.
                        </p>
                    )}

                    {data?.docs && data.docs.length > 0 && (
                        <>
                            <div className={
                            viewMode === "grid" ? "grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
                                : "flex flex-col gap-4"}>

                                {data.docs.map((book) => {
                                    const workId = book.key.split("/").pop() ?? "";

                                    return (
                                        <BookCard
                                            key={book.key}
                                            id={workId}
                                            title={book.title}
                                            authors={book.author_name}
                                            coverId={book.cover_i}
                                            year={book.first_publish_year}
                                            rating={book.ratings_average}
                                            ratingsCount={book.ratings_count}
                                            viewMode={viewMode}
                                        />
                                    );
                                })}
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="mt-8 flex items-center justify-center gap-4">

                                    <button type="button"
                                        disabled={page === 1 || isFetching}
                                        onClick={() => setPage((p) => p - 1)}
                                        className="cursor-pointer rounded-lg border border-olive-300 px-4 py-2 text-sm text-primary hover:bg-olive-100 disabled:opacity-50">
                                        Previous
                                    </button>

                                    <span className="text-sm text-primary">
                                        Page {page} of {totalPages}
                                    </span>

                                    <button type="button"
                                        disabled={page >= totalPages || isFetching}
                                        onClick={() => setPage((p) => p + 1)}
                                        className="cursor-pointer rounded-lg border border-olive-300 px-4 py-2 text-sm text-primary hover:bg-olive-100 disabled:opacity-50">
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
                    <SlidersHorizontal size={36}
                        className="mx-auto mb-3 text-olive-500"/>
                    <h2 className="text-lg font-semibold text-primary">
                        Find your next favourite book
                    </h2>
                    <p className="mt-2 text-sm text-olive-600">
                        Enter a book title, author, or ISBN to get started.
                    </p>
                </div>
            )}
        </div>
    );
}