"use client";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import BookCard from "@/features/books/components/BookCard";
import Loader from "@/components/Loader";
import { useLibrary } from "@/features/library/hooks/useLibrary";

export default function ContinueReading() {
    const { books, isLoading } = useLibrary();

    const readingBooks = books.filter((book) => book.status === "currently-reading");

    if(isLoading){
        return (
            <div className="flex justify-center py-10">
                <Loader />
            </div>
        );
    }

    return (
        <section>
            <div className="mb-5 flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-semibold text-primary-hover dark:text-olive-200">
                        Continue Reading
                    </h2>
                    <p className="mt-1 text-sm text-olive-600 dark:text-olive-400">
                        Pick up where you left off.
                    </p>
                </div>

                <Link href="/mylibrary"
                    className="group inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline dark:text-olive-300">
                    View library
                    <ArrowRight size={15} />
                </Link>
            </div>

            {readingBooks.length === 0 ? (
                <div className="rounded-xl border border-dashed border-olive-300 bg-olive-50 p-8 text-center dark:border-slate-700 dark:bg-slate-800">
                    <BookOpen size={32} className="mx-auto text-olive-500 dark:text-olive-400"/>

                    <h3 className="mt-3 font-semibold text-primary dark:text-olive-200">
                        No books in progress
                    </h3>

                    <p className="mt-1 text-sm text-olive-600 dark:text-olive-400">
                        Start reading a book to see it here.
                    </p>

                    <Link href="/explore"
                        className="mt-4 inline-block rounded-lg bg-primary px-4 py-2 text-sm text-white hover:opacity-90 dark:bg-olive-700 dark:hover:bg-olive-600">
                        Explore Books
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
                    {readingBooks.slice(0, 5).map((book) => (
                        <BookCard
                            key={book.id}
                            id={book.id}
                            title={book.title}
                            authors={book.authors}
                            coverId={book.coverId}
                            year={book.firstPublishYear}
                            rating={book.rating}
                            ratingsCount={book.ratingsCount}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}