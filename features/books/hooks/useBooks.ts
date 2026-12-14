"use client";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { searchBooks } from "@/api/bookApi";

export function useBooks(query: string, page: number = 1, limit: number = 20){
    return useQuery({
        queryKey: ["books", query, page, limit],
        queryFn: () => searchBooks(query, page, limit),
        enabled: Boolean(query.trim()),
        placeholderData: keepPreviousData,
    });
}