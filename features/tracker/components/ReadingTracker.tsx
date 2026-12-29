"use client";
import { useState } from "react";
import Link from "next/link";
import { useLibrary } from "@/features/library/hooks/useLibrary";
import type { ReadingStatus } from "@/features/library/types/libraryType";
import Loader from "@/components/Loader";
import EmptyState from "@/components/EmptyState";
import { useReadingTracker } from "@/features/tracker/hooks/useReadingTracker";
import ReadingGoal from "@/features/tracker/components/ReadingGoal";
import ReadingProgressBox from "@/features/tracker/components/ReadingProgressBox";
import {createDefaultProgress, getCompletedBooksForYear, getLocalDateString} from "@/features/tracker/utils/trackerUtils";
import ReadingStreak from "./ReadingStreak";
import SuccessMessage from "@/components/SuccessMessage";
import type { ReadingProgress } from "@/features/tracker/types/trackerType";

export default function ReadingTracker() {

    const {books, isLoading: libraryLoading, updateBook} = useLibrary();
    const {progressRecords, notes, reviews, streak, isLoading: trackerLoading, saveProgress, createNote,editNote, removeNote, createReview, editReview, removeReview} = useReadingTracker();
    const [selectedBookId, setSelectedBookId] = useState("");
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSaveProgress = (progress: ReadingProgress) => {
        saveProgress(progress);
        setShowSuccess(true);
    };

    if(libraryLoading || trackerLoading){
        return <Loader />;
    }

    const selectedBook = books.find((book) => book.id === selectedBookId);
    const selectedProgress = progressRecords.find((item) => item.bookId === selectedBookId);
    const currentYear = new Date().getFullYear();
    const completedBooks = getCompletedBooksForYear(books, progressRecords, currentYear);

    const handleStatusChange = (bookId: string,status: ReadingStatus,completionDate?: string)=>{
        // Update the book status in My Library
        updateBook(bookId, { status });
        const existingProgress = progressRecords.find((item) => item.bookId === bookId);

        // Create or update progress when completing a book
        // Also update an existing record when changing away from Completed
        if(status === "completed" || existingProgress){
            const updatedProgress = {...(existingProgress ?? createDefaultProgress(bookId)),
                completionDate: status === "completed" ? completionDate ?? getLocalDateString()
                    : undefined,
                updatedAt: new Date().toISOString(),
            };
            saveProgress(updatedProgress);
        }
    };

    return (
        <div className="space-y-3">
            <SuccessMessage
                message="Reading progress saved successfully!"
                isVisible={showSuccess}
                onClose={() => setShowSuccess(false)}
            />
            {/* Page heading */}
            <div>
                <h1 className="text-3xl font-bold text-olive-800 dark:text-white">
                    Reading Tracker
                </h1>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    Track your reading progress, maintain notes, and achieve your reading goals.
                </p>
            </div>

            <ReadingStreak streak={streak} />

            {/* Annual Reading Goal */}
            <ReadingGoal completedBooks={completedBooks} />

            {/* My Reading Progress */}
            <section>
                <div className="mb-3">
                    <h2 className="text-xl font-semibold text-olive-800 dark:text-white">
                        My Reading Progress
                    </h2>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Select a book to view and update your reading progress.
                    </p>
                </div>

                {books.length === 0 ? (
                    <div className="rounded-xl bg-white p-8 text-center dark:bg-slate-900">
                        <EmptyState title="Your library is empty"
                            description="Add books to your library before tracking your reading progress."/>

                        <Link href="/explore" className="mt-4 inline-block rounded-lg bg-olive-700 px-5 py-2 text-sm font-medium text-white hover:bg-olive-800">
                            Explore Books
                        </Link>
                    </div>
                ) : (
                    <>
                        {/* Book Selection */}
                        <div className="mb-6 max-w-md">
                            <label htmlFor="reading-book"
                                className="mb-2 block text-sm font-medium text-olive-800 dark:text-white">
                                Select a Book
                            </label>

                            <select id="reading-book" value={selectedBookId}
                                onChange={(event) => setSelectedBookId(event.target.value)}
                                className="w-full cursor-pointer rounded-lg border border-olive-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-olive-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white" >
                                <option value="">
                                    Choose a book from your library
                                </option>

                                {books.map((book) => (
                                    <option key={book.id} value={book.id}>
                                        {book.title}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Selected Book Progress */}
                        {!selectedBook ? (
                            <EmptyState title="No book selected"
                                description="Select a book from the dropdown to view its reading progress."/>
                        ) : (
                            <div>
                                <ReadingProgressBox
                                    book={selectedBook}
                                    progress={selectedProgress}
                                    notes={notes}
                                    reviews={reviews}
                                    onSaveProgress={handleSaveProgress}
                                    onStatusChange={handleStatusChange}
                                    onAddNote={createNote}
                                    onUpdateNote={editNote}
                                    onDeleteNote={removeNote}
                                    onAddReview={createReview}
                                    onUpdateReview={editReview}
                                    onDeleteReview={removeReview}
                                />
                            </div>
                        )}
                    </>
                )}
            </section>
        </div>
    );
}