"use client";
import { useQuery } from "@tanstack/react-query";
import { getBooksBySubject } from "@/api/bookApi";

export function useBooksBySubject( subject: string, limit: number = 20 ){
    return useQuery({
        queryKey: ["subjectBooks", subject, limit],
        queryFn: () => getBooksBySubject(subject, limit),
        enabled: Boolean(subject.trim()),
    });
}