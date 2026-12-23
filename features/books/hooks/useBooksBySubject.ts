"use client";

import { useQuery } from "@tanstack/react-query";
import { searchBooks } from "@/api/bookApi";

export function useBooksBySubject(subject: string, limit: number = 20) {
    return useQuery({
        queryKey: ["subjectBooks", subject, limit],
        queryFn: () =>
            searchBooks({
                query: `subject:${subject}`,
                sort: "rating",
                limit,
            }),
        enabled: Boolean(subject.trim()),
    });
}