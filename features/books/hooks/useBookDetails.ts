"use client";
import { useQuery } from "@tanstack/react-query";
import { getBookDetails } from "@/api/bookApi";

export function useBookDetails(workId: string) {
    return useQuery({
        queryKey: ["bookDetails", workId],
        queryFn: () => getBookDetails(workId),
        enabled: Boolean(workId),
    });
}