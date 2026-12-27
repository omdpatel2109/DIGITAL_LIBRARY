"use client";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getAuthorWorks } from "@/api/authorApi";

export function useAuthorWorks(
    authorId: string,
    limit: number = 20, // 20 books fetched
    offset: number = 0 // how many books to be skipped, offset = 20 so book fetch from 21st book
) {
    return useQuery({
        queryKey: ["authorWorks", authorId, limit, offset],
        queryFn: () => getAuthorWorks(authorId, limit, offset),
        enabled: Boolean(authorId),
        placeholderData: keepPreviousData,
    });
}