"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Loader from "@/components/Loader";
import BookCard from "@/features/books/components/BookCard";
import { usePopularBooks } from "@/features/books/hooks/usePopularBooks";
import ErrorMessage from "@/components/ErrorMessage";

export default function FeaturedBooks() {
    const { data, isLoading, isError } = usePopularBooks(10);
    const scrollRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const handleScroll = () => {
        const element = scrollRef.current;
        if (!element) return;
        setCanScrollLeft(element.scrollLeft > 0);
        setCanScrollRight(
            element.scrollLeft + element.clientWidth < element.scrollWidth - 1
        );
    };

    const scrollBooks = (direction: "left" | "right") => {
        const element = scrollRef.current;
        if (!element) return;
        element.scrollBy({
            left: direction === "left" ? -element.clientWidth : element.clientWidth,
        });
    };

    if(isLoading){
        return (
            <section>
                <h2 className="mb-5 text-2xl font-bold text-primary dark:text-olive-200">
                    Featured & Popular Books
                </h2>
                <div className="flex justify-center py-10">
                    <Loader />
                </div>
            </section>
        );
    }

    if(isError){
        return (
            <section>
                <h2 className="mb-3 text-2xl font-bold text-primary dark:text-olive-200">
                    Featured & Popular Books
                </h2>
                <ErrorMessage message="Failed to load popular books. Please try again later." />
            </section>
        );
    }

    const books = data?.docs ?? [];

    return (
        <section>
            <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                    <h2 className="text-xl font-bold text-primary dark:text-olive-200">
                        Featured & Popular Books
                    </h2>
                    <p className="mt-1 text-sm text-primary dark:text-olive-400">
                        Discover books loved and rated by readers.
                    </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                    <Link href="/explore"
                        className="text-sm font-medium text-primary hover:underline dark:text-olive-300">
                        Explore more
                    </Link>

                    <div className="flex gap-2">
                        <button type="button" onClick={() => scrollBooks("left")}
                            disabled={!canScrollLeft} aria-label="Scroll books left"
                            className="rounded-full border border-olive-300 p-2 text-primary transition hover:bg-olive-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-olive-200 dark:hover:bg-slate-800 cursor-pointer">
                            <ArrowLeft size={18} />
                        </button>

                        <button type="button" onClick={() => scrollBooks("right")}
                            disabled={!canScrollRight} aria-label="Scroll books right"
                            className="rounded-full border border-olive-300 p-2 text-primary transition hover:bg-olive-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-olive-200 dark:hover:bg-slate-800 cursor-pointer">
                            <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            </div>

            {books.length === 0 ? (
                <p className="py-6 text-center text-primary dark:text-olive-400">
                    No popular books are available right now.
                </p>
            ) : (
                <div ref={scrollRef} onScroll={handleScroll}
                    className="flex gap-4 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {books.map((book) => (
                        <div key={book.key}
                            className="w-[48%] shrink-0 sm:w-[30%] lg:w-[19%]">
                            <BookCard
                                id={book.key}
                                title={book.title}
                                authors={book.author_name}
                                coverId={book.cover_i}
                                year={book.first_publish_year}
                                rating={book.ratings_average}
                                ratingsCount={book.ratings_count}
                                genres={book.subject ?? []}
                            />
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}