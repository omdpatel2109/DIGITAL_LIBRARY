"use client";
import BookCard from "@/features/books/components/BookCard";
import Loader from "@/components/Loader";
import { useSimilarBooks } from "@/features/books/hooks/useSimilarBooks";
import ErrorMessage from "@/components/ErrorMessage";

interface SimilarBooksProps {
    subjects: string[];
    currentBookId: string;
}

export default function SimilarBooks({subjects, currentBookId }: SimilarBooksProps) {
    const { data, isLoading, isError } = useSimilarBooks(subjects);
    if (!subjects.length) return null;
    //remove the selected book from the similar books
    const books = data?.works?.filter(
        (book) => book.key.split("/").pop() !== currentBookId
    ) ?? [];

    return (
        <section className="mt-10">
            <h2 className="text-xl font-semibold text-primary dark:text-white">
                Similar Books
            </h2>

            {isLoading && <Loader />}

            {isError && (
                <ErrorMessage message={"Unable to load similar books."} />
            )}

            {!isLoading && !isError && books.length === 0 && (
                <p className="mt-3 text-sm text-olive-600 dark:text-olive-300">
                    No similar books found.
                </p>
            )}

            {!isLoading && !isError && books.length > 0 && (
                <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
                    {books.slice(0, 5).map((book) => (
                        <BookCard
                            key={book.key}
                            id={book.key.split("/").pop() ?? ""}
                            title={book.title}
                            coverId={book.cover_id}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}