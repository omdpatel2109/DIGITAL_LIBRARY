import BookCard from "@/features/books/components/BookCard";
import Loader from "@/components/Loader";
import ErrorMessage from "@/components/ErrorMessage";
import Link from "next/link";
import { useBooksBySubject } from "@/features/books/hooks/useBooksBySubject";
import { ArrowRight } from "lucide-react";

export default function BookSection({title, query}: {
    title: string; query: ReturnType<typeof useBooksBySubject>
}) {
    const { data, isLoading, isError, error } = query;

    return (
        <section>
            <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-primary-hover dark:text-olive-200">
                    {title}
                </h2>

                <Link href={`/explore?subject=${encodeURIComponent(title.toLowerCase().replaceAll(" ", "_"))}`}
                    className="group inline-flex items-center gap-1 text-sm font-medium text-primary dark:text-olive-300">
                    <span className="hover:underline"> Explore more </span>
                    <ArrowRight size={15}/>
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

            {!isLoading && !isError && data?.docs?.length === 0 && (
                <p className="py-5 text-sm text-olive-600 dark:text-olive-400">
                    No books found in this category.
                </p>
            )}

            {data?.docs && data.docs.length > 0 && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
                {data.docs.map((book) => (
                    <BookCard
                        key={book.key}
                        id={book.key}
                        title={book.title}
                        authors={book.author_name ?? []}
                        coverId={book.cover_i}
                        year={book.first_publish_year}
                        rating={book.ratings_average}
                        ratingsCount={book.ratings_count}
                        genres={book.subject ?? []}
                    />
                ))}
            </div>
        )}
        </section>
    );
}