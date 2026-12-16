"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Loader from "@/components/Loader";
import BookCard from "@/features/books/components/BookCard";
import { usePopularBooks } from "@/features/books/hooks/usePopularBooks";

export default function FeaturedBooks() {
    const { data, isLoading, isError } = usePopularBooks(10);

    if (isLoading) {
        return (
            <section>
                <h2 className="mb-5 text-2xl font-bold text-primary">
                    Featured & Popular Books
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
                <h2 className="mb-3 text-2xl font-bold text-primary">
                    Featured & Popular Books
                </h2>

                <p className="text-red-600">
                    Failed to load popular books. Please try again later.
                </p>
            </section>
        );
    }

    const books = data?.docs ?? [];

    return (
        <section>
            <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                    <h2 className="text-2xl font-bold text-primary">
                        Featured & Popular Books
                    </h2>

                    <p className="mt-1 text-sm text-olive-600">
                        Discover books loved and rated by readers.
                    </p>
                </div>

                <Link
                    href="/explore"
                    className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                    Explore more
                    <ArrowRight size={16} />
                </Link>
            </div>

            {books.length === 0 ? (
                <p className="py-6 text-center text-olive-600">
                    No popular books are available right now.
                </p>
            ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {books.map((book) => (
                        <BookCard
                            key={book.key}
                            id={book.key}
                            title={book.title}
                            authors={book.author_name}
                            coverId={book.cover_i}
                            year={book.first_publish_year}
                            rating={book.ratings_average}
                            ratingsCount={book.ratings_count}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}