import type { ReadingProgress } from "@/features/tracker/types/trackerType";
import type { LibraryBook } from "@/features/library/types/libraryType";

// Calculate reading percentage
export function calculateReadingPercentage(
    currentPage: number,
    totalPages: number
): number {
    if (totalPages <= 0) {
        return 0;
    }

    const percentage = (currentPage / totalPages) * 100;

    return Math.min(100, Math.max(0, Math.round(percentage)));
}

// Calculate remaining pages
export function calculateRemainingPages(
    currentPage: number,
    totalPages: number
): number {
    return Math.max(0, totalPages - currentPage);
}

// Create a default progress record
export function createDefaultProgress(
    bookId: string
): ReadingProgress {
    return {
        bookId,
        currentPage: 0,
        totalPages: 0,
        updatedAt: new Date().toISOString(),
    };
}

// Format a date for display
export function formatReadingDate(date?: string): string {
    if (!date) {
        return "Not recorded";
    }

    return new Date(`${date}T00:00:00`).toLocaleDateString();
}

// from here new
export function getProgressPercentage(progress: ReadingProgress): number {
    if (progress.progressType === "percentage") {
        return Math.min(100, Math.max(0, progress.percentage ?? 0));
    }

    return calculateReadingPercentage(
        progress.currentPage,
        progress.totalPages
    );
}

export function getLocalDateString(): string {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

export function getCompletedBooksForYear(
    books: LibraryBook[],
    progressRecords: ReadingProgress[],
    year: number
): number {
    const completedBookIds = new Set(
        books
            .filter((book) => book.status === "completed")
            .map((book) => book.id)
    );

    const countedBookIds = new Set<string>();

    progressRecords.forEach((progress) => {
        if (
            !progress.completionDate ||
            !completedBookIds.has(progress.bookId)
        ) {
            return;
        }

        const completionYear = new Date(
            `${progress.completionDate}T00:00:00`
        ).getFullYear();

        if (completionYear === year) {
            countedBookIds.add(progress.bookId);
        }
    });

    return countedBookIds.size;
}