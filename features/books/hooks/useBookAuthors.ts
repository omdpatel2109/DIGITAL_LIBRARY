"use client";
import { useQueries } from "@tanstack/react-query";
import { getAuthorDetails } from "@/api/authorApi";

interface BookAuthor {
    author: {
        key: string;
    };
}

export function useBookAuthors(authors: BookAuthor[] = []) {
    // Extract author IDs from Open Library keys
    const authorIds = authors.map((item) =>
        item.author.key.split("/").filter(Boolean).pop() ?? ""
    );

    // Fetch all author details
    const authorQueries = useQueries({
        queries: authorIds.map((authorId) => ({
            queryKey: ["authorDetails", authorId],
            queryFn: () => getAuthorDetails(authorId),
            enabled: Boolean(authorId),
        })),
    });

    // Return the actual author names
    const authorNames = authorQueries
        .map((query) => query.data?.name)
        .filter((name): name is string => Boolean(name));

    const isLoading = authorQueries.some((query) => query.isLoading);

    return { authorNames, isLoading };
}
