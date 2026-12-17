"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useLibrary } from "@/features/library/hooks/useLibrary";
import type { ReadingStatus } from "@/features/library/types/libraryType";
import { getBookCoverUrl } from "@/features/books/utils/bookUtils";
import Loader from "@/components/Loader";
import AddToLibraryButton from "@/features/library/components/AddToLibraryButton";
import BookFavoriteButton from "@/features/books/components/BookFavoriteButton";
import { Star } from "lucide-react";

type LibraryFilter = "all" | "favorites" | ReadingStatus;

export default function MyLibrary() {
    const { books, isLoading, updateBook, removeBook } = useLibrary();
    const [selectedFilter, setSelectedFilter] = useState<LibraryFilter>("all");

    const filteredBooks = books.filter((book) => {
        if(selectedFilter === "all"){
            return true;
        }

        if(selectedFilter === "favorites"){
            return book.isFavorite;
        }

        return book.status === selectedFilter;
    });

    const filters: { label: string; value: LibraryFilter }[] = [
        { label: "All Books", value: "all" },
        { label: "Favourites", value: "favorites" },
        { label: "Want to Read", value: "want-to-read" },
        { label: "Currently Reading", value: "currently-reading" },
        { label: "Completed", value: "completed" },
    ];

    if(isLoading){
        return (
            <Loader />
        );
    }

    return (
        <div className="space-y-10">

            {/* Page heading */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-olive-800 dark:text-white">
                    My Library
                </h1>

                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    Manage your personal book collection.
                </p>
            </div>

            {/* Reading status filters */}
            <div className="mb-6 flex flex-wrap gap-2">
                {filters.map((filter) => (
                    <button key={filter.value} type="button"
                        onClick={() => setSelectedFilter(filter.value)}
                        className={`rounded-lg px-4 py-2 text-sm font-medium transition cursor-pointer ${
                            selectedFilter === filter.value
                                ? "bg-olive-700 text-white"
                                : "bg-white text-olive-700 hover:bg-olive-100 dark:bg-slate-800 dark:text-gray-200"
                        }`}>
                        {filter.label}
                    </button>
                ))}
            </div>

            {/* Book list */}
            {filteredBooks.length === 0 ? (
                <div className="rounded-xl bg-white p-8 text-center dark:bg-slate-900">
                    <h2 className="text-lg font-semibold text-olive-800 dark:text-white">
                        {books.length === 0
                            ? "Your library is empty"
                            : "No books found"}
                    </h2>

                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        {books.length === 0
                            ? "Explore books and add them to your library."
                            : "There are no books in this reading category yet."}
                    </p>

                    {books.length === 0 && (
                        <Link href="/explore"
                            className="mt-4 inline-block rounded-lg bg-olive-700 px-5 py-2 text-sm font-medium text-white hover:bg-olive-800">
                            Explore Books
                        </Link>
                    )}
                </div>
            ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">

                    {filteredBooks.map((book) => (
                        <div key={book.id}
                            className="flex h-full flex-col overflow-hidden rounded-xl border border-olive-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
                            {/* Book cover */}
                            <div className="relative aspect-[2/3] overflow-hidden bg-olive-100">
                                <Link href={`/books/${book.id}`} className="absolute inset-0">
                                    <Image src={getBookCoverUrl(book.coverId, "M")}
                                        alt={`${book.title} book cover`} fill unoptimized
                                        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 180px"
                                        className="object-cover"/>
                                </Link>

                                {/* Action buttons */}
                                <div className="absolute bottom-2 right-2 z-10 flex items-center gap-2">
                                    <AddToLibraryButton
                                        id={book.id}
                                        title={book.title}
                                        authors={book.authors}
                                        coverId={book.coverId}
                                        firstPublishYear={book.firstPublishYear}
                                        rating={book.rating}
                                        ratingsCount={book.ratingsCount}
                                    />

                                    <BookFavoriteButton
                                        id={book.id}
                                        title={book.title}
                                        authors={book.authors}
                                        coverId={book.coverId}
                                        firstPublishYear={book.firstPublishYear}
                                    />
                                </div>
                            </div>

                            {/* Book information */}
                            <div className="flex flex-1 flex-col p-3">
                                <div>
                                    <Link href={`/books/${book.id}`}>
                                        <h2 className="line-clamp-2 font-semibold text-olive-800 hover:underline dark:text-white">
                                            {book.title}
                                        </h2>
                                    </Link>

                                    <p className="mt-1 line-clamp-1 text-sm text-gray-500 dark:text-gray-400">
                                        {book.authors.length > 0 ? book.authors.join(", ")
                                            : "Unknown author"}
                                    </p>

                                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                        Published: {book.firstPublishYear ?? "Year unavailable"}
                                    </p>

                                    <div className="mt-2 flex items-center gap-1 text-sm">
                                        <Star
                                            size={15}
                                            className="fill-yellow-400 text-yellow-500"
                                        />

                                        <span className="font-medium text-olive-800 dark:text-white">
                                            {book.rating !== undefined
                                                ? book.rating.toFixed(1)
                                                : "N/A"}
                                        </span>

                                        <span className="text-xs text-gray-500 dark:text-gray-400">
                                            ({book.ratingsCount !== undefined
                                                ? `${book.ratingsCount.toLocaleString()} ratings`
                                                : "No ratings"})
                                        </span>
                                    </div>
                                </div>

                                {/* Bottom controls pinned to the end */}
                                <div className="mt-auto pt-3">
                                    {/* Reading status */}
                                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400">
                                        Reading Status
                                    </label>

                                    <select value={book.status} onChange={(event) =>
                                            updateBook(book.id, {
                                                status: event.target.value as ReadingStatus,
                                            })
                                        } className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-2 py-2 text-xs text-gray-700 outline-none focus:border-olive-600 dark:border-slate-600 dark:bg-slate-800 dark:text-white cursor-pointer">
                                        <option value="want-to-read">Want to Read</option>
                                        <option value="currently-reading">Currently Reading</option>
                                        <option value="completed">Completed</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}