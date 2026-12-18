import type { ReadingProgress } from "@/features/tracker/types/trackerType";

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