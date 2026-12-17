"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { useBooks } from "@/features/books/hooks/useBooks";
import ExploreFilters from "@/features/explore/components/ExploreFilters";
import RecentSearches from "@/features/explore/components/RecentSearches";
import ExploreBooks from "@/features/explore/components/ExploreBooks";
import type {BookSearchType, BookSortOption} from "@/features/books/types/bookType";
import type { ViewMode } from "@/features/explore/types/exploreTypes";
import { getRecentSearches, saveRecentSearch, clearRecentSearches } from "@/features/explore/utils/recentSearchStorage";
const BOOKS_PER_PAGE = 20;

export default function Explore() {

    const router = useRouter();
    const searchParams = useSearchParams();
    // Initial values from URL
    const initialQuery = searchParams.get("q") ?? "";
    // Search input
    const [input, setInput] = useState(initialQuery);
    const [search, setSearch] = useState(initialQuery);
    // Search type
    const [searchType, setSearchType] = useState<BookSearchType>((searchParams.get("type") as BookSearchType) ?? "all");

    // Filters
    const [genre, setGenre] = useState(searchParams.get("genre") ?? "");
    const [language, setLanguage] = useState(searchParams.get("language") ?? "");
    const [yearFrom, setYearFrom] = useState(searchParams.get("yearFrom") ?? "");
    const [yearTo, setYearTo] = useState(searchParams.get("yearTo") ?? "");
    // Sorting
    const [sort, setSort] = useState<BookSortOption>((searchParams.get("sort") as BookSortOption) ?? "relevance");
    // Pagination
    const [page, setPage] = useState(Number(searchParams.get("page")) || 1);
    // View mode
    const [viewMode, setViewMode] = useState<ViewMode>("grid");
    // Recent searches
    const [recentSearches, setRecentSearches] = useState<string[]>([]);

    // Load recent searches
    useEffect(() => {
        setRecentSearches(getRecentSearches());
    }, []);

    // Fetch books
    const { data, isLoading, isFetching, isError, error} = useBooks({ query: search, searchType,
        genre, language, yearFrom: yearFrom ? Number(yearFrom) : undefined,
        yearTo: yearTo ? Number(yearTo) : undefined, sort, page, limit: BOOKS_PER_PAGE,
    });

    // Update URL when search or filters change
    useEffect(() => {
        const params = new URLSearchParams();
        if(search){
            params.set("q", search);
        }
        if(searchType !== "all"){
            params.set("type", searchType);
        }
        if(genre){
            params.set("genre", genre);
        }
        if(language){
            params.set("language", language);
        }
        if(yearFrom){
            params.set("yearFrom", yearFrom);
        }
        if(yearTo){
            params.set("yearTo", yearTo);
        }
        if(sort !== "relevance"){
            params.set("sort", sort);
        }
        if(page > 1){
            params.set("page", String(page));
        }

        const queryString = params.toString();
        const newUrl = queryString ? `/explore?${queryString}` : "/explore";
        router.replace(newUrl, { scroll: false });
    }, [search, searchType, genre, language, yearFrom, yearTo, sort, page, router ]);

    // Handle search
    function handleSearch(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const trimmedSearch = input.trim();
        if(!trimmedSearch){
            setSearch("");
            setPage(1);
            return;
        }
        setPage(1);
        setSearch(trimmedSearch);
        // Save recent search
        const updatedSearches = saveRecentSearch(trimmedSearch);
        setRecentSearches(updatedSearches);
    }

    // Clear all filters and search
    function handleClearFilters() {
        setInput("");
        setSearch("");
        setSearchType("all");
        setGenre("");
        setLanguage("");
        setYearFrom("");
        setYearTo("");
        setSort("relevance");
        setPage(1);
    }

    // Select a recent search
    function handleSelectSearch(selectedSearch: string) {
        setInput(selectedSearch);
        setSearch(selectedSearch);
        setPage(1);
    }

    // Clear recent search history
    function handleClearHistory() {
        clearRecentSearches();
        setRecentSearches([]);
    }

    // Calculate total pages
    const totalPages = data ? Math.ceil(data.numFound / BOOKS_PER_PAGE): 0;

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

            {/* Search and Filters */}
            <ExploreFilters input={input} setInput={setInput}
                searchType={searchType} setSearchType={(value) => {
                    setSearchType(value);
                    setPage(1);
                }}
                genre={genre} setGenre={(value) => {
                    setGenre(value);
                    setPage(1);
                }}
                language={language}
                setLanguage={(value) => {
                    setLanguage(value);
                    setPage(1);
                }}
                yearFrom={yearFrom} setYearFrom={(value) => {
                    setYearFrom(value);
                    setPage(1);
                }}
                yearTo={yearTo} setYearTo={(value) => {
                    setYearTo(value);
                    setPage(1);
                }}
                sort={sort} setSort={(value) => {
                    setSort(value);
                    setPage(1);
                }}
                viewMode={viewMode}
                setViewMode={setViewMode}
                onSearch={handleSearch}
                onClearFilters={handleClearFilters}
            />

            {/* Recent Searches */}
            <RecentSearches recentSearches={recentSearches} onSelectSearch={handleSelectSearch}
                onClearHistory={handleClearHistory}/>

            {/* Book Results */}
            <ExploreBooks data={data} isLoading={isLoading} isFetching={isFetching}
                isError={isError} errorMessage={error?.message ?? "Something went wrong."}
                search={search} viewMode={viewMode}
                page={page} totalPages={totalPages} setPage={setPage}/>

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