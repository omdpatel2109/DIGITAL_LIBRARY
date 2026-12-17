
"use client";

import { useQueries } from "@tanstack/react-query";
import { getAuthorDetails } from "@/api/authorApi";

interface BookAuthor {
    author: {
        key: string;
    };
}

export function useBookAuthors(authors: BookAuthor[] = []) {
    const authorIds = authors.map((item) =>
        item.author.key.split("/").filter(Boolean).pop() ?? ""
    );

    const authorQueries = useQueries({
        queries: authorIds.map((authorId) => ({
            queryKey: ["authorDetails", authorId],
            queryFn: () => getAuthorDetails(authorId),
            enabled: Boolean(authorId),
        })),
    });

    const authorDetails = authorQueries
        .map((query, index) => ({
            id: authorIds[index],
            name: query.data?.name,
        }))
        .filter(
            (author): author is { id: string; name: string } =>
                Boolean(author.id && author.name)
        );

    const authorNames = authorDetails.map((author) => author.name);
    const isLoading = authorQueries.some((query) => query.isLoading);

    return {
        authors: authorDetails,
        authorNames,
        isLoading,
    };
}
