import type {ReadingProgress, ReadingNote, BookReview, ReadingGoal} from "@/features/tracker/types/trackerType";
const PROGRESS_KEY = "booknest-reading-progress";
const NOTES_KEY = "booknest-reading-notes";
const REVIEWS_KEY = "booknest-book-reviews";
const GOAL_KEY = "booknest-reading-goal";

// Generate unique IDs
function generateId(): string {
    if(typeof crypto !== "undefined" && crypto.randomUUID){
        return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

// Safely read localStorage
function getStoredData<T>(key: string, fallback: T): T {
    try{
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) as T : fallback;
    }catch(error){
        console.error(`Failed to read ${key}:`, error);
        return fallback;
    }
}

// Safely save localStorage
function saveStoredData<T>(key: string, data: T): void {
    try{
        localStorage.setItem(key, JSON.stringify(data));
    }catch(error){
        console.error(`Failed to save ${key}:`, error);
        throw error;
    }
}

//READING PROGRESS
export function getReadingProgress(): ReadingProgress[] {
    return getStoredData<ReadingProgress[]>(PROGRESS_KEY, []);
}

export function saveReadingProgress(progress: ReadingProgress): ReadingProgress[] {
    const records = getReadingProgress();
    const updatedRecords = records.some((item) => item.bookId === progress.bookId)
        ? records.map((item) =>item.bookId === progress.bookId ? progress : item)
        : [...records, progress];
    saveStoredData(PROGRESS_KEY, updatedRecords);

    return updatedRecords;
}

export function deleteReadingProgress(bookId: string): ReadingProgress[] {
    const updatedRecords = getReadingProgress().filter((item) => item.bookId !== bookId);
    saveStoredData(PROGRESS_KEY, updatedRecords);
    return updatedRecords;
}

// READING NOTES
export function getReadingNotes(): ReadingNote[] {
    return getStoredData<ReadingNote[]>(NOTES_KEY, []);
}

export function addReadingNote(bookId: string, content: string): ReadingNote[] {
    const notes = getReadingNotes();
    const now = new Date().toISOString();

    const newNote: ReadingNote = {
        id: generateId(),
        bookId,
        content,
        createdAt: now,
        updatedAt: now,
    };

    const updatedNotes = [...notes, newNote];
    saveStoredData(NOTES_KEY, updatedNotes);
    return updatedNotes;
}

export function updateReadingNote(noteId: string, content: string): ReadingNote[] {
    const updatedNotes = getReadingNotes().map((note) =>
        note.id === noteId ? { ...note, content, updatedAt: new Date().toISOString() } : note
    );

    saveStoredData(NOTES_KEY, updatedNotes);
    return updatedNotes;
}

export function deleteReadingNote(noteId: string): ReadingNote[] {
    const updatedNotes = getReadingNotes().filter((note) => note.id !== noteId);
    saveStoredData(NOTES_KEY, updatedNotes);
    return updatedNotes;
}

// REVIEWS 

export function getBookReviews(): BookReview[] {
    return getStoredData<BookReview[]>(REVIEWS_KEY, []);
}

export function addBookReview(bookId: string, rating: number, review: string): BookReview[] {
    const reviews = getBookReviews();
    const now = new Date().toISOString();
    const newReview: BookReview = {
        id: generateId(),
        bookId,
        rating,
        review,
        createdAt: now,
        updatedAt: now,
    };

    const updatedReviews = [...reviews, newReview];
    saveStoredData(REVIEWS_KEY, updatedReviews);
    return updatedReviews;
}

export function updateBookReview(reviewId: string,rating: number,review: string): BookReview[] {
    const updatedReviews = getBookReviews().map((item) =>
        item.id === reviewId ? {...item, rating, review, updatedAt: new Date().toISOString()}
            : item
    );

    saveStoredData(REVIEWS_KEY, updatedReviews);
    return updatedReviews;
}

export function deleteBookReview(reviewId: string): BookReview[] {
    const updatedReviews = getBookReviews().filter(
        (item) => item.id !== reviewId
    );

    saveStoredData(REVIEWS_KEY, updatedReviews);
    return updatedReviews;
}

//ANNUAL GOAL 

export function getReadingGoal(): ReadingGoal | null {
    return getStoredData<ReadingGoal | null>(GOAL_KEY, null);
}

export function saveReadingGoal(targetBooks: number): ReadingGoal {
    const goal: ReadingGoal = {
        year: new Date().getFullYear(),
        targetBooks,
        updatedAt: new Date().toISOString(),
    };

    saveStoredData(GOAL_KEY, goal);
    return goal;
}