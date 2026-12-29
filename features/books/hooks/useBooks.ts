"use client";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { searchBooks } from "@/api/bookApi";
import type { BookSearchOptions } from "@/features/books/types/bookType";

export function useBooks(options: BookSearchOptions) {
    const searchQuery = options.query.trim();
    const searchOptions = { ...options, query: searchQuery };

    const hasValidSearch = searchOptions.searchType === "isbn"
        ? searchQuery.length >= 10 : searchQuery.length >= 2;

    const hasFilters = Boolean(
        searchOptions.genre ||
        searchOptions.language ||
        searchOptions.yearFrom ||
        searchOptions.yearTo
    );

    const hasSorting = searchOptions.sort !== "relevance";

    return useQuery({
        queryKey: ["books", searchOptions],
        queryFn: () => searchBooks(searchOptions),
        enabled: hasValidSearch || hasFilters || hasSorting,
        placeholderData: keepPreviousData, //keep previous data when reload or pagination 
        retry: false, //disable automatic retry when api fails
    });
}