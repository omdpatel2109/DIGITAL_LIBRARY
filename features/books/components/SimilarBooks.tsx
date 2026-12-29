"use client";
import { useQueries } from "@tanstack/react-query";
import BookCard from "@/features/books/components/BookCard";
import Loader from "@/components/Loader";
import { useSimilarBooks } from "@/features/books/hooks/useSimilarBooks";
import ErrorMessage from "@/components/ErrorMessage";
import { getBookRatings } from "@/api/bookApi";

interface SimilarBooksProps {
    subjects: string[];
    currentBookId: string;
}

export default function SimilarBooks({subjects, currentBookId}: SimilarBooksProps){
    const { data, isLoading, isError } = useSimilarBooks(subjects);

    const books = data?.works?.filter(
        (book) => book.key.split("/").pop() !== currentBookId.split("/").pop()
    ).slice(0, 5) ?? [];

    // Fetch ratings for similar books
    const ratingQueries = useQueries({
        queries: books.map((book) => {
            const workId = book.key.split("/").pop() ?? "";

            return {
                queryKey: ["bookRatings", workId],
                queryFn: () => getBookRatings(workId),
                enabled: Boolean(workId),
                staleTime: 5 * 60 * 1000,
                retry: false,
            };
        }),
    });

    if (!subjects.length) return null;

    return (
        <section className="mt-10">
            <h2 className="text-xl font-semibold text-primary dark:text-white">
                Similar Books
            </h2>

            {isLoading && <Loader />}

            {isError && (
                <ErrorMessage message="Unable to load similar books." />
            )}

            {!isLoading && !isError && books.length === 0 && (
                <p className="mt-3 text-sm text-olive-600 dark:text-olive-300">
                    No similar books found.
                </p>
            )}

            {!isLoading && !isError && books.length > 0 && (
                <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
                    {books.map((book, index) => {
                        const ratingData = ratingQueries[index]?.data?.summary;

                        return (
                            <BookCard
                                key={book.key}
                                id={book.key.split("/").pop() ?? ""}
                                title={book.title}
                                authors={book.authors?.map(
                                    (author) => author.name
                                ) ?? []}
                                coverId={book.cover_id}
                                year={book.first_publish_year}
                                rating={ratingData?.average ?? book.ratings_average}
                                ratingsCount={ratingData?.count ?? book.ratings_count}
                            />
                        );
                    })}
                </div>
            )}
        </section>
    );
}