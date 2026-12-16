"use client";
import { useQuery } from "@tanstack/react-query";
import { getBookEditions } from "@/api/bookApi";

export function useBookEditions(workId: string) {
    return useQuery({
        queryKey: ["bookEditions", workId],
        queryFn: () => getBookEditions(workId),
        enabled: Boolean(workId),
    });
}
