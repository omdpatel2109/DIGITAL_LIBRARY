"use client";
import BookCard from "@/features/books/components/BookCard";
import Loader from "@/components/Loader";
import ErrorMessage from "@/components/ErrorMessage";
import Link from "next/link";
import { useBooksBySubject } from "@/features/books/hooks/useBooksBySubject";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useRef, useState } from "react";

export default function BookSection({title, query}:{title: string; query: ReturnType<typeof useBooksBySubject>}){
    const { data, isLoading, isError, error } = query;
    const scrollRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const handleScroll = () => {
        const element = scrollRef.current;
        if (!element) return;
        setCanScrollLeft(element.scrollLeft > 0);
        setCanScrollRight(element.scrollLeft + element.clientWidth < element.scrollWidth - 1);
    };

    const scrollBooks = (direction: "left" | "right") => {
        const element = scrollRef.current;
        if (!element) return;

        element.scrollBy({left: direction === "left" ? -element.clientWidth : element.clientWidth, behavior: "smooth"});
    };

    return (
        <section>
            <div className="mb-5 flex items-center justify-between gap-3">
                <h2 className="text-xl font-semibold text-primary-hover dark:text-olive-200">
                    {title}
                </h2>
                <div className="flex shrink-0 items-center gap-3">
                    <Link className="text-sm font-medium text-primary hover:underline dark:text-olive-300"
                        href={`/explore?subject=${encodeURIComponent(title.toLowerCase().replaceAll(" ", "_"))}`}>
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
                <div ref={scrollRef} onScroll={handleScroll} //overflow-x-auto–Allows horizontal scrolling
                    className="flex gap-4 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {data.docs.map((book) => (
                        <div key={book.key} className="w-[48%] shrink-0 sm:w-[30%] lg:w-[19%]">
                            <BookCard
                                id={book.key}
                                title={book.title}
                                authors={book.author_name ?? []}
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