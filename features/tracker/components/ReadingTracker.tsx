"use client";

import Link from "next/link";

import { useLibrary } from "@/features/library/hooks/useLibrary";
import type { ReadingStatus } from "@/features/library/types/libraryType";

import Loader from "@/components/Loader";

import { useReadingTracker } from "@/features/tracker/hooks/useReadingTracker";

import ReadingGoal from "@/features/tracker/components/ReadingGoal";
import ReadingProgress from "@/features/tracker/components/ReadingProgress";

export default function ReadingTracker() {
    const {
        books,
        isLoading: libraryLoading,
        updateBook,
    } = useLibrary();

    const {
        progressRecords,
        notes,
        reviews,
        isLoading: trackerLoading,
        saveProgress,
        createNote,
        editNote,
        removeNote,
        createReview,
        editReview,
        removeReview,
    } = useReadingTracker();

    if (libraryLoading || trackerLoading) {
        return <Loader />;
    }

    const currentYear = new Date().getFullYear();

    const completedBooks = books.filter((book) => {
        if (book.status !== "completed") {
            return false;
        }

        const progress = progressRecords.find(
            (item) => item.bookId === book.id
        );

        return progress?.completionDate
            ? new Date(`${progress.completionDate}T00:00:00`).getFullYear() === currentYear
            : false;
    }).length;

    return (
        <div className="space-y-8">
            {/* Page heading */}
            <div>
                <h1 className="text-3xl font-bold text-olive-800 dark:text-white">
                    Reading Tracker
                </h1>

                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    Track your reading progress, maintain notes, and achieve your reading goals.
                </p>
            </div>

            {/* Annual reading goal */}
            <ReadingGoal completedBooks={completedBooks} />

            {/* Reading progress */}
            <section>
                <div className="mb-5">
                    <h2 className="text-xl font-semibold text-olive-800 dark:text-white">
                        My Reading Progress
                    </h2>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Update your reading records and keep track of your books.
                    </p>
                </div>

                {books.length === 0 ? (
                    <div className="rounded-xl bg-white p-8 text-center dark:bg-slate-900">
                        <h3 className="text-lg font-semibold text-olive-800 dark:text-white">
                            Your library is empty
                        </h3>

                        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                            Add books to your library before tracking your reading progress.
                        </p>

                        <Link
                            href="/explore"
                            className="mt-4 inline-block rounded-lg bg-olive-700 px-5 py-2 text-sm font-medium text-white hover:bg-olive-800"
                        >
                            Explore Books
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                        {books.map((book) => {
                            const progress = progressRecords.find(
                                (item) => item.bookId === book.id
                            );

                            return (
                                <ReadingProgress
                                    key={book.id}
                                    book={book}
                                    progress={progress}
                                    notes={notes}
                                    reviews={reviews}
                                    onSaveProgress={saveProgress}
                                    onStatusChange={(bookId, status: ReadingStatus) =>
                                        updateBook(bookId, { status })
                                    }
                                    onAddNote={createNote}
                                    onUpdateNote={editNote}
                                    onDeleteNote={removeNote}
                                    onAddReview={createReview}
                                    onUpdateReview={editReview}
                                    onDeleteReview={removeReview}
                                />
                            );
                        })}
                    </div>
                )}
            </section>
        </div>
    );
}