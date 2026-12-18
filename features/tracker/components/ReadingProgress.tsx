"use client";

import type { LibraryBook, ReadingStatus } from "@/features/library/types/libraryType";

import type {
    ReadingProgress as ReadingProgressType,
    ReadingNote,
    BookReview,
} from "@/features/tracker/types/trackerType";

import ReadingRecordForm from "@/features/tracker/components/ReadingRecordForm";
import ReadingNotes from "@/features/tracker/components/ReadingNotes";
import ReviewForm from "@/features/tracker/components/ReviewForm";

import {
    calculateReadingPercentage,
    calculateRemainingPages,
} from "@/features/tracker/utils/trackerUtils";

interface ReadingProgressProps {
    book: LibraryBook;
    progress?: ReadingProgressType;
    notes: ReadingNote[];
    reviews: BookReview[];

    onSaveProgress: (progress: ReadingProgressType) => void;
    onStatusChange: (bookId: string, status: ReadingStatus) => void;

    onAddNote: (bookId: string, content: string) => void;
    onUpdateNote: (noteId: string, content: string) => void;
    onDeleteNote: (noteId: string) => void;

    onAddReview: (bookId: string, rating: number, review: string) => void;
    onUpdateReview: (reviewId: string, rating: number, review: string) => void;
    onDeleteReview: (reviewId: string) => void;
}

export default function ReadingProgress({
    book,
    progress,
    notes,
    reviews,
    onSaveProgress,
    onStatusChange,
    onAddNote,
    onUpdateNote,
    onDeleteNote,
    onAddReview,
    onUpdateReview,
    onDeleteReview,
}: ReadingProgressProps) {
    const currentPage = progress?.currentPage ?? 0;
    const totalPages = progress?.totalPages ?? 0;

    const percentage = calculateReadingPercentage(
        currentPage,
        totalPages
    );

    const remainingPages = calculateRemainingPages(
        currentPage,
        totalPages
    );

    return (
        <article className="rounded-xl border border-olive-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div>
                <h2 className="text-lg font-semibold text-olive-800 dark:text-white">
                    {book.title}
                </h2>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    {book.authors.length > 0
                        ? book.authors.join(", ")
                        : "Unknown author"}
                </p>
            </div>

            {/* Progress summary */}
            <div className="mt-5">
                <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-700 dark:text-gray-300">
                        Reading Progress
                    </span>

                    <span className="font-semibold text-olive-700 dark:text-olive-300">
                        {percentage}%
                    </span>
                </div>

                <div className="mt-2 h-3 overflow-hidden rounded-full bg-olive-100 dark:bg-slate-700">
                    <div
                        className="h-full rounded-full bg-olive-700 transition-all"
                        style={{ width: `${percentage}%` }}
                    />
                </div>

                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                    {currentPage} of {totalPages} pages read
                    {totalPages > 0 && ` · ${remainingPages} pages remaining`}
                </p>
            </div>

            <ReadingRecordForm
                book={book}
                progress={progress}
                onSave={onSaveProgress}
                onStatusChange={onStatusChange}
            />

            <ReadingNotes
                bookId={book.id}
                notes={notes}
                onAdd={onAddNote}
                onUpdate={onUpdateNote}
                onDelete={onDeleteNote}
            />

            <ReviewForm
                bookId={book.id}
                reviews={reviews}
                onAdd={onAddReview}
                onUpdate={onUpdateReview}
                onDelete={onDeleteReview}
            />
        </article>
    );
}