
import type { LibraryBook, ReadingStatus } from "@/features/library/types/libraryType";
import type { ReadingProgress, ReadingGoal } from "@/features/tracker/types/trackerType";

export interface AnalyticsData {
    totalBooks: number;
    completedBooks: number;
    currentlyReading: number;
    wantToRead: number;
    totalPagesRead: number;
    monthlyCompletions: { month: string; books: number }[];
    statusDistribution: { name: string; value: number }[];
    genreStats: { genre: string; books: number }[];
    completionTrends: { month: string; books: number }[];
    goal: ReadingGoal | null;
    goalProgress: number;
    remainingBooks: number;
}

const statusLabels: Record<ReadingStatus, string> = {
    "want-to-read": "Want to Read",
    "currently-reading": "Currently Reading",
    completed: "Completed",
};

export function calculateAnalytics(
    books: LibraryBook[],
    progressRecords: ReadingProgress[],
    goal: ReadingGoal | null
): AnalyticsData {
    const currentYear = new Date().getFullYear();

    const completedBooks = books.filter(
        book => book.status === "completed"
    ).length;

    const currentlyReading = books.filter(
        book => book.status === "currently-reading"
    ).length;

    const wantToRead = books.filter(
        book => book.status === "want-to-read"
    ).length;

    // Total pages currently read across all saved progress records
    const totalPagesRead = progressRecords.reduce(
        (total, progress) => total + Math.max(0, progress.currentPage),
        0
    );

    // Count completed books by month
    const monthlyCompletions = Array.from({ length: 12 }, (_, index) => {
        const month = index;

        const count = progressRecords.filter(progress => {
            if (!progress.completionDate) return false;

            const date = new Date(`${progress.completionDate}T00:00:00`);

            return (
                date.getFullYear() === currentYear &&
                date.getMonth() === month
            );
        }).length;

        return {
            month: new Date(currentYear, month).toLocaleString("en", {
                month: "short",
            }),
            books: count,
        };
    });

    // Reading status distribution
    const statusDistribution = (
        Object.keys(statusLabels) as ReadingStatus[]
    ).map(status => ({
        name: statusLabels[status],
        value: books.filter(book => book.status === status).length,
    }));

    // Favourite genres
    const genreCounts: Record<string, number> = {};

    books.forEach(book => {
        book.genres?.forEach(genre => {
            const cleanedGenre = genre.trim();

            if (cleanedGenre) {
                genreCounts[cleanedGenre] =
                    (genreCounts[cleanedGenre] || 0) + 1;
            }
        });
    });

    const genreStats = Object.entries(genreCounts)
        .map(([genre, count]) => ({ genre, books: count }))
        .sort((a, b) => b.books - a.books);

    // Cumulative completion trends
    let cumulativeBooks = 0;

    const completionTrends = monthlyCompletions.map(item => {
        cumulativeBooks += item.books;

        return {
            month: item.month,
            books: cumulativeBooks,
        };
    });

    // Annual reading goal
    const validGoal =
        goal?.year === currentYear ? goal : null;

    const completedThisYear = progressRecords.filter(progress => {
        if (!progress.completionDate) return false;

        return (
            new Date(`${progress.completionDate}T00:00:00`).getFullYear() ===
            currentYear &&
            books.some(
                book =>
                    book.id === progress.bookId &&
                    book.status === "completed"
            )
        );
    }).length;

    const goalProgress = validGoal
        ? Math.min(
            100,
            Math.round((completedThisYear / validGoal.targetBooks) * 100)
        )
        : 0;

    const remainingBooks = validGoal
        ? Math.max(0, validGoal.targetBooks - completedThisYear)
        : 0;

    return {
        totalBooks: books.length,
        completedBooks,
        currentlyReading,
        wantToRead,
        totalPagesRead,
        monthlyCompletions,
        statusDistribution,
        genreStats,
        completionTrends,
        goal: validGoal,
        goalProgress,
        remainingBooks,
    };
}
