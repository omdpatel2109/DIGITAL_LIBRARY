"use client";
import BookCard from "@/features/books/components/BookCard";
import Loader from "@/components/Loader";
import ErrorMessage from "@/components/ErrorMessage";
import { useRecommendedBooks } from "@/features/home/hooks/useRecommendedBooks";

export default function RecommendedBooks() {
    const {data, isLoading, isError, error, interests, isLibraryLoading } = useRecommendedBooks();

    if (isLibraryLoading || isLoading) {
        return (
            <section>
                <h2 className="mb-5 text-xl font-semibold text-primary-hover dark:text-olive-200">
                    Recommended for You
                </h2>

                <div className="flex justify-center py-10">
                    <Loader />
                </div>
            </section>
        );
    }

    if (isError) {
        return (
            <section>
                <h2 className="mb-5 text-xl font-semibold text-primary-hover dark:text-olive-200">
                    Recommended for You
                </h2>

                <ErrorMessage message={ error instanceof Error ? error.message : "Unable to load recommendations."}/>
            </section>
        );
    }

    if(!data || data.length === 0){
        return null;
    }

    return (
        <section>
            <div className="mb-5">
                <h2 className="text-xl font-semibold text-primary-hover dark:text-olive-200">
                    Recommended for You
                </h2>

                <p className="mt-1 text-sm text-olive-600 dark:text-olive-400">
                    {interests.length > 0
                        ? `Based on your reading interests: ${interests.join(", ")}`
                        : "Popular books you might enjoy"}
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
                {data.map((book) => (
                    <BookCard
                        key={book.key}
                        id={book.key}
                        title={book.title}
                        authors={book.author_name ?? []}
                        coverId={book.cover_i}
                        year={book.first_publish_year}
                        rating={book.ratings_average}
                        ratingsCount={book.ratings_count}
                        genres={book.subject ?? interests}
                    />
                ))}
            </div>
        </section>
    );
}