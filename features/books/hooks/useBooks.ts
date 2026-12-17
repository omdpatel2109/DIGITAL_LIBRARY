"use client";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { searchBooks } from "@/api/bookApi";
import type { BookSearchOptions } from "@/features/books/types/bookType";

export function useBooks(options: BookSearchOptions) {
    const searchQuery = options.query.trim();
    const searchOptions = {...options, query: searchQuery};

    return useQuery({
        queryKey: ["books", searchOptions],
        queryFn: () => searchBooks(searchOptions),
        enabled: searchOptions.searchType === "isbn"
            ? searchQuery.length >= 10 : searchQuery.length >= 2,

        placeholderData: keepPreviousData,
        retry: false,
    });
}
