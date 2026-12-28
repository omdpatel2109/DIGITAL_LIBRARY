"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Clock } from "lucide-react";
import BookCard from "@/features/books/components/BookCard";
import type { RecentlyViewedBook } from "@/features/home/types/homeTypes";
import { getRecentlyViewedBooks } from "@/features/home/utils/recentlyViewedStorage";

export default function RecentlyViewed() {
    const [books, setBooks] = useState<RecentlyViewedBook[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setBooks(getRecentlyViewedBooks());
        setIsLoading(false);
    }, []);

    if(isLoading){
        return null;
    }

    return (
        <section>
            <div className="mb-5 flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-semibold text-primary-hover dark:text-olive-200">
                        Recently Viewed
                    </h2>

                    <p className="mt-1 text-sm text-primary dark:text-olive-400">
                        Continue exploring books you recently opened.
                    </p>
                </div>
            </div>

            {books.length === 0 ? (
                <div className="rounded-xl border border-dashed border-olive-300 bg-olive-50 p-8 text-center dark:border-slate-700 dark:bg-slate-800">
                    <Clock size={32} className="mx-auto text-olive-500 dark:text-olive-400"/>

                    <h3 className="mt-3 font-semibold text-primary dark:text-olive-200">
                        No recently viewed books
                    </h3>

                    <p className="mt-1 text-sm text-primary dark:text-olive-400">
                        Open a book to see it here.
                    </p>

                    <Link href="/explore"
                        className="mt-4 inline-block rounded-lg bg-primary px-4 py-2 text-sm text-white hover:opacity-90 dark:bg-olive-700 dark:hover:bg-olive-600">
                        Discover Books
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
                    {books.slice(0, 5).map((book) => (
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