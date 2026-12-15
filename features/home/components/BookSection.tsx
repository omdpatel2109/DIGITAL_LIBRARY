import BookCard from "@/features/books/components/BookCard";
import Loader from "@/components/Loader";
import ErrorMessage from "@/components/ErrorMessage";
import Link from "next/link";
import { useBooksBySubject } from "@/features/books/hooks/useBooksBySubject";

export default function BookSection({title, query}: {
    title: string;
    query: ReturnType<typeof useBooksBySubject>;
}) {
    const { data, isLoading, isError, error } = query;

    return (
        <section>
            <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-primary-hover">
                    {title}
                </h2>

                <Link
                    href={`/explore?subject=${encodeURIComponent(title.toLowerCase().replaceAll(" ", "_"))}`}
                    className="text-sm font-medium text-primary hover:underline">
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
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
                    {data.works.map((book) => {
                        const workId = book.key.split("/").pop() ?? "";

                        return (
                            <BookCard key={book.key} id={workId}
                                title={book.title}
                                coverId={book.cover_id}/>
                        );
                    })}
                </div>
            )}
        </section>
    );
}