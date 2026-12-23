//for recently view section pass the rating 
"use client";
import { useQuery } from "@tanstack/react-query";
import { getBookRatings } from "@/api/bookApi";

export function useBookRatings(workId: string) {
    return useQuery({
        queryKey: ["bookRatings", workId],
        queryFn: () => getBookRatings(workId),
        enabled: Boolean(workId),
        retry: false,
    });
}