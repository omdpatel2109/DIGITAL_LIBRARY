"use client";

import { useQuery } from "@tanstack/react-query";
import { getPopularBooks } from "@/api/bookApi";

export function usePopularBooks(limit: number = 10) {
    return useQuery({
        queryKey: ["popularBooks", limit],
        queryFn: () => getPopularBooks(limit),
    });
}