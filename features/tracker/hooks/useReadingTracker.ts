"use client";
import { useCallback, useEffect, useState } from "react";
import type {ReadingProgress, ReadingNote, BookReview} from "@/features/tracker/types/trackerType";
import {getReadingProgress, saveReadingProgress, deleteReadingProgress, getReadingNotes,addReadingNote, updateReadingNote, deleteReadingNote, getBookReviews, addBookReview,updateBookReview, deleteBookReview} from "@/features/tracker/utils/trackerStorage";

export function useReadingTracker() {
    const [progressRecords, setProgressRecords] = useState<ReadingProgress[]>([]);
    const [notes, setNotes] = useState<ReadingNote[]>([]);
    const [reviews, setReviews] = useState<BookReview[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setProgressRecords(getReadingProgress());
        setNotes(getReadingNotes());
        setReviews(getBookReviews());
        setIsLoading(false);
    }, []);

    const saveProgress = useCallback((progress: ReadingProgress) => {
        setProgressRecords(saveReadingProgress(progress));
    }, []);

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

    return { progressRecords, notes, reviews, isLoading, saveProgress, removeProgress, createNote, editNote, removeNote, createReview, editReview, removeReview };
}