"use client";
import { useQuery } from "@tanstack/react-query";
import { getPopularBooks, searchBooks } from "@/api/bookApi";
import { useLibrary } from "@/features/library/hooks/useLibrary";
import { getTopReadingInterests } from "@/features/home/utils/recommendationUtils";

export function useRecommendedBooks() {
    const { books, isLoading: isLibraryLoading } = useLibrary();
    const interests = getTopReadingInterests(books);
    const savedBookIds = books.map((book) => book.id);

    const query = useQuery({
        queryKey: ["recommendedBooks", interests, savedBookIds],
        enabled: !isLibraryLoading,

        queryFn: async () => {
            // Show popular books if the user has no reading interests.
            if(interests.length === 0){
                const response = await getPopularBooks(10);
                return response.docs;
            }

            // Fetch books based on the user's interests.
            const responses = await Promise.all(
                interests.map((genre) =>
                    searchBooks({query: "", genre, sort: "rating", limit: 8,})
                )
            );

            const savedIds = new Set(savedBookIds);
            // Combine results from all interests.
            const recommendedBooks = responses.flatMap((response) => response.docs)
                .filter((book) => {
                    const workId = book.key.split("/").filter(Boolean).pop() ?? book.key;
                    return !savedIds.has(workId);
                });

            // Remove duplicate books.
            const uniqueBooks = Array.from(new Map(recommendedBooks.map((book) => [book.key, book])).values());

            // Sort by rating and return maximum 10 books.
            return uniqueBooks.sort(
                (a, b) =>
                    (b.ratings_average ?? 0) -
                    (a.ratings_average ?? 0)
                )
                .slice(0, 10);
        },
    });

    return {...query, interests, isLibraryLoading};
}