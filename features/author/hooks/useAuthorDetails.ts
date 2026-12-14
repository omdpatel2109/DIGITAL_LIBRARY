"use client";
import { useQuery } from "@tanstack/react-query";
import { getAuthorDetails } from "@/api/authorApi";

export function useAuthorDetails(authorId: string) {
    return useQuery({
        queryKey: ["authorDetails", authorId],
        queryFn: () => getAuthorDetails(authorId),
        enabled: Boolean(authorId),
    });
}