
"use client";

import { useQuery } from "@tanstack/react-query";
import { getBooksBySubject } from "@/api/bookApi";

export function useSimilarBooks(subjects: string[] = []) {
    const subject = subjects[0] ?? "";

    return useQuery({
        queryKey: ["similarBooks", subject],
        queryFn: () => getBooksBySubject(subject, 9),
        enabled: Boolean(subject),
        staleTime: 5 * 60 * 1000,
    });
}
