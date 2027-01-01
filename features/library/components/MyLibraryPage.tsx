"use client";
import Image from "next/image";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import { useLibrary } from "@/features/library/hooks/useLibrary";
import type { ReadingStatus } from "@/features/library/types/libraryType";
import { getBookCoverUrl } from "@/features/books/utils/bookUtils";
import Loader from "@/components/Loader";
import AddToLibraryButton from "@/features/library/components/AddToLibraryButton";
import BookFavoriteButton from "@/features/books/components/BookFavoriteButton";
import { Star, X } from "lucide-react";
import EmptyState from "@/components/EmptyState";
import SuccessMessage from "@/components/SuccessMessage";

type LibraryFilter = "all" | "favorites" | ReadingStatus;

export default function MyLibrary() {
    const { books, isLoading, updateBook, removeBook } = useLibrary();
    const [selectedFilter, setSelectedFilter] = useState<LibraryFilter>("all");
    const BOOKS_PER_PAGE = 10;
    const [currentPage, setCurrentPage] = useState(1);
    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    useEffect(() => {
        const handleFavoriteAdded = () => {
            setSuccessMessage("Book added to your favorites successfully!");
        };

        window.addEventListener("favorite-added", handleFavoriteAdded);
        return () => {
            window.removeEventListener("favorite-added", handleFavoriteAdded);
        };
    }, []);

    const filteredBooks = books.filter((book) => {
        const searchTerm = search.trim().toLowerCase();
        const matchesSearch = book.title.toLowerCase().includes(searchTerm) ||
            book.authors.some((author) => author.toLowerCase().includes(searchTerm));

        const matchesFilter = selectedFilter === "all" ? true 
            : selectedFilter === "favorites"
            ? book.isFavorite : book.status === selectedFilter;

        return matchesSearch && matchesFilter;
    });

    const totalPages = Math.ceil(filteredBooks.length / BOOKS_PER_PAGE);
    const startIndex = (currentPage - 1) * BOOKS_PER_PAGE;
    const currentBooks = filteredBooks.slice(startIndex, startIndex + BOOKS_PER_PAGE);
    const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);
    // Reset to page 1 if the current page becomes invalid
    useEffect(() => {
        if(currentPage > Math.max(1, totalPages)){
            setCurrentPage(Math.max(1, totalPages));
        }
    }, [currentPage, totalPages]);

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
        <div className="space-y-7">
            <SuccessMessage message={successMessage} isVisible={!!successMessage}
                onClose={() => setSuccessMessage("")}/>
            {/* Page heading */}
            <div className="mb-6 flex justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-olive-800 dark:text-white">
                        My Library
                    </h1>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                        Manage your personal book collection.
                    </p>
                </div>
            </div>

            <div className="flex justify-between">    
                {/* Search My Library */}
                <form onSubmit={(event) => {
                        event.preventDefault();
                        setSearch(searchInput);
                        setCurrentPage(1);
                    }} className=" flex w-full max-w-md items-center gap-2">
                    <div className="relative flex-1">
                        <input type="text" value={searchInput}
                            onChange={(event) => setSearchInput(event.target.value)}
                            placeholder="Search by book title or author..."
                            className="w-full rounded-lg border border-olive-300 bg-white px-4 py-3 pr-10 text-sm text-olive-800 outline-none focus:border-olive-600 focus:ring-2 focus:ring-olive-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"/>
                        {searchInput && (
                            <button type="button" onClick={() => {
                                    setSearchInput("");
                                    setSearch("");
                                    setCurrentPage(1);
                                }} aria-label="Clear search"
                                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-olive-500 hover:text-olive-800 dark:hover:text-white">
                                <X className="h-4 w-4"/>
                            </button>
                        )}
                    </div>
                    {searchInput && <button type="submit" className="w-24 shrink-0 rounded-lg bg-olive-700 px-4 py-3 text-sm font-medium text-white hover:bg-olive-800 cursor-pointer">
                        Search
                    </button>}
                </form>

                {/* Reading status filters */}
                <div className="">
                    <select id="book-filter" value={selectedFilter}
                        onChange={(e) => {
                            setSelectedFilter(e.target.value as LibraryFilter);
                            setCurrentPage(1);
                        }} className="w-[250px] max-w-xs cursor-pointer rounded-lg border border-olive-300 bg-white px-4 py-2.5 text-sm text-olive-800 outline-none focus:border-olive-600 focus:ring-2 focus:ring-olive-200 dark:border-slate-700 dark:bg-slate-800 dark:text-gray-200">
                        {filters.map((filter) => (
                            <option key={filter.value} value={filter.value}>
                                {filter.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Book list */}
            {filteredBooks.length === 0 ? (
                <div className="">
                    <EmptyState  title={books.length===0 ? "Your library is empty." : "No books found."}
                    description={books.length===0 ? "Explore books and add them to your library." : "There are no books in this reading category yet."}/>

                    {books.length === 0 && (
                        <Link href="/explore" className="mt-4 inline-block rounded-lg bg-olive-700 px-5 py-2 text-sm font-medium text-white hover:bg-olive-800">
                            Explore Books
                        </Link>
                    )}
                </div>
            ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">

                    {currentBooks.map((book) => (
                        <div key={book.id} className="flex h-full flex-col overflow-hidden rounded-xl border border-olive-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
                            {/* Book cover */}
                            <div className="relative aspect-[2/3] overflow-hidden bg-olive-100">
                                <Link href={`/books/${book.id}`} className="absolute inset-0">
                                    <Image src={getBookCoverUrl(book.coverId, "M")}
                                        alt={`${book.title} book cover`} fill unoptimized
                                        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 180px" className="object-cover"/>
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
                                        {book.authors.length > 0 ? book.authors : "Unknown author"}
                                    </p>

                                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                        Published: {book.firstPublishYear ?? "Year unavailable"}
                                    </p>

                                    <div className="mt-2 flex items-center gap-1 text-sm">
                                        <Star size={15} className="fill-yellow-400 text-yellow-500"/>

                                        <span className="font-medium text-olive-800 dark:text-white">
                                            {book.rating !== undefined ? book.rating.toFixed(1): "N/A"}
                                        </span>

                                        <span className="text-xs text-gray-500 dark:text-gray-400">
                                            ({book.ratingsCount !== undefined
                                                ? `${book.ratingsCount.toLocaleString()} ratings` : "No ratings"})
                                        </span>
                                    </div>
                                </div>

                                {/* Bottom controls pinned to the end */}
                                <div className="mt-auto pt-3">
                                    {/* Reading status */}
                                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400">
                                        Reading Status
                                    </label>

                                    <select value={book.status}
                                        onChange={async (event) => {
                                            try {
                                                await updateBook(book.id, {
                                                    status: event.target.value as ReadingStatus,
                                                });
                                            } catch (error) {
                                                console.error("Failed to update reading status:", error);
                                            }
                                        }}
                                        className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-2 py-2 text-xs text-gray-700 outline-none focus:border-olive-600 dark:border-slate-600 dark:bg-slate-800 dark:text-white cursor-pointer"
                                    >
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
            {/* Pagination */}
            {totalPages > 1 && (
                <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                    {/* Previous button */}
                    <button type="button" onClick={() => setCurrentPage((prev) => prev - 1)}
                        disabled={currentPage === 1}
                        className="rounded-lg border border-olive-300 px-3 py-2 text-sm text-olive-800 hover:bg-olive-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800 cursor-pointer">
                        Previous
                    </button>
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                        Page {currentPage} of {totalPages}
                    </span>
                    {/* Next button */}
                    <button type="button" onClick={() => setCurrentPage((prev) => prev + 1)}
                        disabled={currentPage === totalPages}
                        className="rounded-lg border border-olive-300 px-3 py-2 text-sm text-olive-800 hover:bg-olive-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800 cursor-pointer">
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}