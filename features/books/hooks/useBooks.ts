
"use client";

import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { searchBooks } from "@/api/bookApi";

export function useBooks(
    query: string,
    page: number = 1,
    limit: number = 20
) {
    const searchQuery = query.trim();

    return useQuery({
        queryKey: ["books", searchQuery, page, limit],
        queryFn: () => searchBooks(searchQuery, page, limit),
        enabled: searchQuery.length >= 2,
        placeholderData: keepPreviousData,
        retry: false,
    });
}
