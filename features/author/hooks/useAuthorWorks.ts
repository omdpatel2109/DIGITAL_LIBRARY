"use client";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getAuthorWorks } from "@/api/authorApi";

export function useAuthorWorks(
    authorId: string,
    limit: number = 20,
    offset: number = 0
) {
    return useQuery({
        queryKey: ["authorWorks", authorId, limit, offset],
        queryFn: () => getAuthorWorks(authorId, limit, offset),
        enabled: Boolean(authorId),
        placeholderData: keepPreviousData,
    });
}