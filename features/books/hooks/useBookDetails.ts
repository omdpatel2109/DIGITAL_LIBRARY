"use client";
import { useQuery } from "@tanstack/react-query";
import { getBookDetails } from "@/api/bookApi";

export function useBookDetails(workId: string) {
    return useQuery({
        // The data is related to bookDetails
        // The author ID is .....
        // Keep this data in the cache under this unique key
        queryKey: ["bookDetails", workId],
        queryFn: () => getBookDetails(workId),
        enabled: Boolean(workId),
    });
}