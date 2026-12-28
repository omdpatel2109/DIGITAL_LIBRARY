// "use client";
// import { useCallback, useEffect, useState } from "react";
// import type {ReadingProgress, ReadingNote, BookReview} from "@/features/tracker/types/trackerType";
// import {getReadingProgress, saveReadingProgress, deleteReadingProgress, getReadingNotes,addReadingNote, updateReadingNote, deleteReadingNote, getBookReviews, addBookReview,updateBookReview, deleteBookReview} from "@/features/tracker/utils/trackerStorage";

// export function useReadingTracker() {
//     const [progressRecords, setProgressRecords] = useState<ReadingProgress[]>([]);
//     const [notes, setNotes] = useState<ReadingNote[]>([]);
//     const [reviews, setReviews] = useState<BookReview[]>([]);
//     const [isLoading, setIsLoading] = useState(true);

//     useEffect(() => {
//         setProgressRecords(getReadingProgress());
//         setNotes(getReadingNotes());
//         setReviews(getBookReviews());
//         setIsLoading(false);
//     }, []);

//     const saveProgress = useCallback((progress: ReadingProgress) => {
//         setProgressRecords(saveReadingProgress(progress));
//     }, []);

//     const removeProgress = useCallback((bookId: string) => {
//         setProgressRecords(deleteReadingProgress(bookId));
//     }, []);

//     const createNote = useCallback((bookId: string, content: string) => {
//         setNotes(addReadingNote(bookId, content));
//     }, []);

//     const editNote = useCallback((noteId: string, content: string) => {
//         setNotes(updateReadingNote(noteId, content));
//     }, []);

//     const removeNote = useCallback((noteId: string) => {
//         setNotes(deleteReadingNote(noteId));
//     }, []);

//     const createReview = useCallback((bookId: string, rating: number, review: string) => {
//         setReviews(addBookReview(bookId, rating, review));
//     }, []);

//     const editReview = useCallback((reviewId: string, rating: number, review: string) => {
//         setReviews(updateBookReview(reviewId, rating, review));
//     }, []);

//     const removeReview = useCallback((reviewId: string) => {
//         setReviews(deleteBookReview(reviewId));
//     }, []);

//     return { progressRecords, notes, reviews, isLoading, saveProgress, removeProgress, createNote, editNote, removeNote, createReview, editReview, removeReview };
// }

"use client";
import { useCallback, useEffect, useState } from "react";
import type {ReadingProgress, ReadingNote, BookReview} from "@/features/tracker/types/trackerType";
import {getReadingProgress, saveReadingProgress, deleteReadingProgress, getReadingNotes,addReadingNote, updateReadingNote, deleteReadingNote, getBookReviews, addBookReview,updateBookReview, deleteBookReview} from "@/features/tracker/utils/trackerStorage";
import {getReadingStreak, recordReadingDay, type ReadingStreakSummary} from "@/features/tracker/utils/readingStreakStorage";

// Check whether the user's actual reading progress increased.
const hasProgressIncreased = (previous: ReadingProgress | undefined, next: ReadingProgress) => {
    if(next.progressType === "percentage"){
        const nextPercentage = next.percentage ?? 0;

        if (!previous) return nextPercentage > 0;
        if (previous.progressType !== "percentage") return false;
        return nextPercentage > (previous.percentage ?? 0);
    }

    const nextPage = next.currentPage ?? 0;
    if (!previous) return nextPage > 0;

    if (previous.progressType === "percentage") return false;

    return nextPage > previous.currentPage;
};

export function useReadingTracker() {
    const [progressRecords, setProgressRecords] = useState<ReadingProgress[]>([]);
    const [notes, setNotes] = useState<ReadingNote[]>([]);
    const [reviews, setReviews] = useState<BookReview[]>([]);
    const [streak, setStreak] = useState<ReadingStreakSummary>({
        currentStreak: 0, longestStreak: 0, totalReadingDays: 0, lastReadDate: null,
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setProgressRecords(getReadingProgress());
        setNotes(getReadingNotes());
        setReviews(getBookReviews());
        setStreak(getReadingStreak());
        setIsLoading(false);
    }, []);

    const saveProgress = useCallback((progress: ReadingProgress) => {
        const previousProgress = progressRecords.find(
            (record) => record.bookId === progress.bookId
        );

        setProgressRecords(saveReadingProgress(progress));
        if(hasProgressIncreased(previousProgress, progress)){
            setStreak(recordReadingDay());
        }
    }, [progressRecords]);

    const removeProgress = useCallback((bookId: string) => {
        setProgressRecords(deleteReadingProgress(bookId));
    }, []);

    const createNote = useCallback((bookId: string, content: string) => {
        setNotes(addReadingNote(bookId, content));
    }, []);

    const editNote = useCallback((noteId: string, content: string) => {
        setNotes(updateReadingNote(noteId, content));
    }, []);

    const removeNote = useCallback((noteId: string) => {
        setNotes(deleteReadingNote(noteId));
    }, []);

    const createReview = useCallback((bookId: string, rating: number, review: string) => {
        setReviews(addBookReview(bookId, rating, review));
    }, []);

    const editReview = useCallback((reviewId: string, rating: number, review: string) => {
        setReviews(updateBookReview(reviewId, rating, review));
    }, []);

    const removeReview = useCallback((reviewId: string) => {
        setReviews(deleteBookReview(reviewId));
    }, []);

    return {progressRecords, notes, reviews, streak, isLoading, saveProgress, removeProgress,
        createNote, editNote, removeNote, createReview, editReview, removeReview
    };
}   