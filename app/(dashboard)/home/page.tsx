//first page after login
"use client";

import Link from "next/link";
import { useBooksBySubject } from "@/features/books/hooks/useBooksBySubject";
import BookCard from "@/features/books/components/BookCard";
import Loader from "@/components/Loader";
import ErrorMessage from "@/components/ErrorMessage";

export default function HomePage() {
    const fiction = useBooksBySubject("fiction", 8);
    const fantasy = useBooksBySubject("fantasy", 8);
    const scienceFiction = useBooksBySubject("science_fiction", 8);

    return (
        <div className="space-y-10">
            {/* Page Heading */}
            <section>
                <h1 className="text-3xl font-bold text-olive-800">
                    Welcome to BookNest
                </h1>

                <p className="mt-2 text-olive-600">
                    Discover books, explore new stories, and build your
                    personal reading collection.
                </p>

            </section>

            {/* Fiction Section */}
            <BookSection
                title="Fiction"
                query={fiction}
            />

            {/* Fantasy Section */}
            <BookSection
                title="Fantasy"
                query={fantasy}
            />

            {/* Science Fiction Section */}
            <BookSection
                title="Science Fiction"
                query={scienceFiction}
            />
        </div>
    );
}

function BookSection({
    title,
    query,
}: {
    title: string;
    query: ReturnType<typeof useBooksBySubject>;
}) {
    const { data, isLoading, isError, error } = query;

    return (
        <section>
            <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-olive-800">
                    {title}
                </h2>

                <Link
                    href={`/explore?subject=${encodeURIComponent(title.toLowerCase().replaceAll(" ", "_"))}`}
                    className="text-sm font-medium text-olive-700 hover:underline"
                >
                    Explore more
                </Link>
            </div>

            {isLoading && (
                <div className="flex justify-center py-10">
                    <Loader />
                </div>
            )}

            {isError && (
                <ErrorMessage message={error.message} />
            )}

            {!isLoading && !isError && data?.works?.length === 0 && (
                <p className="py-5 text-sm text-olive-600">
                    No books found in this category.
                </p>
            )}

            {data?.works && data.works.length > 0 && (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
                    {data.works.map((book) => {
                        const workId = book.key.split("/").pop() ?? "";

                        return (
                            <BookCard
                                key={book.key}
                                id={workId}
                                title={book.title}
                                coverId={book.cover_id}
                            />
                        );
                    })}
                </div>
            )}
        </section>
    );
}