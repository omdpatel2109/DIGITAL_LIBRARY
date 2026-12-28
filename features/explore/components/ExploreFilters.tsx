"use client";
import { Search, Grid2X2, List, X } from "lucide-react";
import type { BookSearchType, BookSortOption } from "@/features/books/types/bookType";
import type { ExploreFiltersProps } from "@/features/explore/types/exploreTypes";

const GENRES = [ "fiction", "fantasy", "romance", "mystery", "science fiction", "history", "horror", "biography" ];

const LANGUAGES = [
    { label: "English", value: "eng" },
    { label: "Hindi", value: "hin" },
    { label: "Gujarati", value: "guj" },
    { label: "French", value: "fre" },
    { label: "Spanish", value: "spa" },
    { label: "German", value: "ger" },
];

export default function ExploreFilters({ input, setInput, searchType, setSearchType, genre, setGenre, language, setLanguage, yearFrom, setYearFrom, yearTo, setYearTo, sort, setSort, viewMode, setViewMode, onSearch, onClearFilters }: ExploreFiltersProps) {

    const hasActiveFilters = searchType !== "all" || genre || language || yearFrom || yearTo || sort !== "relevance";

    const showClearButton = Boolean(input || hasActiveFilters);
    return (
        <form onSubmit={onSearch} className="space-y-4">
            {/* Search Bar and View Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-1 flex-col gap-3 sm:flex-row">
                    {/* Search Input */}
                    <div className="relative w-full sm:max-w-[500px]">
                        <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-olive-500 dark:text-olive-400"/>

                        <input type="text" value={input} onChange={(e) => setInput(e.target.value)}
                            placeholder="Search books, authors, ISBN..."
                            className="w-full rounded-lg border border-olive-300 bg-white py-2 pl-10 pr-4 text-sm text-primary outline-none focus:border-olive-600 focus:ring-2 focus:ring-olive-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-olive-100 dark:placeholder:text-slate-400 dark:focus:border-olive-500"/>
                    </div>

                    {/* Search Button */}
                    {input && <button type="submit" disabled={!input.trim()}
                        className="cursor-pointer rounded-lg bg-primary px-6 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50 dark:bg-olive-700 dark:hover:bg-olive-600">
                        Search
                    </button>}
                </div>

                {/* Grid and List View */}
                <div className="flex justify-end gap-2">
                    <div className="flex justify-between gap-1 rounded-lg border border-olive-400 p-0.5 dark:border-slate-600">
                        <button type="button" onClick={() => setViewMode("grid")}
                            aria-label="Grid view"
                            aria-pressed={viewMode === "grid"}
                            className={`cursor-pointer rounded-lg border px-1.5 py-1 ${
                                viewMode === "grid" ? "border-primary bg-primary text-white dark:border-olive-500 dark:bg-olive-700"
                                    : "border-olive-100 text-primary hover:bg-olive-100 dark:border-slate-700 dark:text-olive-200 dark:hover:bg-slate-700"
                            }`}>
                            <Grid2X2 size={17} />
                        </button>
                        <button type="button" onClick={() => setViewMode("list")}
                            aria-label="List view"
                            aria-pressed={viewMode === "list"}
                            className={`cursor-pointer rounded-lg border px-1.5 py-1 ${
                                viewMode === "list" ? "border-primary bg-primary text-white dark:border-olive-500 dark:bg-olive-700"
                                    : "border-olive-100 text-primary hover:bg-olive-100 dark:border-slate-700 dark:text-olive-200 dark:hover:bg-slate-700"}`}>
                            <List size={17} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3">
                {/* Search Type */}
                <select value={searchType}
                    onChange={(e) => {
                        setSearchType(e.target.value as BookSearchType);
                    }} className="rounded-lg border border-olive-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-olive-100">
                    <option value="all">All fields</option>
                    <option value="title">Title</option>
                    <option value="author">Author</option>
                    <option value="isbn">ISBN</option>
                </select>

                {/* Genre */}
                <select value={genre} onChange={(e) => setGenre(e.target.value)}
                    className="rounded-lg border border-olive-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-olive-100">
                    <option value="">All genres</option>
                    {GENRES.map((item) => (
                        <option key={item} value={item}>
                            {item.charAt(0).toUpperCase() + item.slice(1)}
                        </option>
                    ))}
                </select>

                {/* Language */}
                <select value={language} onChange={(e) => setLanguage(e.target.value)}
                    className="rounded-lg border border-olive-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-olive-100">
                    <option value="">All languages</option>
                    {LANGUAGES.map((item) => (
                        <option key={item.value} value={item.value}>
                            {item.label}
                        </option>
                    ))}
                </select>

                {/* Publication Year From */}
                <input type="number" placeholder="From year" value={yearFrom}
                    onChange={(e) => setYearFrom(e.target.value)} min={0}
                    className="w-28 rounded-lg border border-olive-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-olive-100 dark:placeholder:text-slate-400"/>

                {/* Publication Year To */}
                <input type="number" placeholder="To year" min={0}
                    value={yearTo} onChange={(e) => setYearTo(e.target.value)}
                    className="w-28 rounded-lg border border-olive-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-olive-100 dark:placeholder:text-slate-400"/>

                {/* Sorting */}
                <select value={sort} onChange={(e) => setSort(e.target.value as BookSortOption)}
                    className="rounded-lg border border-olive-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-olive-100">
                    <option value="relevance">Relevance</option>
                    <option value="rating">Highest rated</option>
                    <option value="newest">Newest first</option>
                    <option value="oldest">Oldest first</option>
                </select>

                {/* Clear Filters */}
                {showClearButton && (
                    <button type="button" onClick={onClearFilters}
                        className="inline-flex cursor-pointer items-center gap-0.5 py-1 text-sm font-medium text-red-600 hover:underline dark:text-red-400">
                        <X className="h-4 w-4" />
                        <span>Clear Filters</span>
                    </button>
                )}
            </div>
        </form>
    );
}