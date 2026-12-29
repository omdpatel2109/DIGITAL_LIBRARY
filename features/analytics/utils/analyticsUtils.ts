import type {LibraryBook, ReadingStatus} from "@/features/library/types/libraryType";
import type {ReadingProgress, ReadingGoal} from "@/features/tracker/types/trackerType";
import {getCompletedBooksForYear} from "@/features/tracker/utils/trackerUtils";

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

export function calculateAnalytics(books: LibraryBook[], progressRecords: ReadingProgress[],goal: ReadingGoal | null): AnalyticsData {

    const currentYear = new Date().getFullYear();
    const completedBooks = books.filter((book) => book.status === "completed").length;
    const currentlyReading = books.filter((book) => book.status === "currently-reading").length;
    const wantToRead = books.filter((book) => book.status === "want-to-read").length;

    // Total pages read from page-based progress records only
    const totalPagesRead = progressRecords.reduce((total, progress) => {
        if(progress.progressType === "percentage"){
            return total;
        }
        return total + Math.max(0, progress.currentPage); //reduce - add the total page into final result 
        }, 0
    );

    // Only count books that are currently marked as Completed
    const completedBookIds = new Set(
        books.filter((book) => book.status === "completed").map((book) => book.id)
    );

    // Store unique book IDs for each month Jan-0, Feb-1, March-2
    const monthlyBookIds = new Map<number, Set<string>>();

    progressRecords.forEach((progress) => {
        if(!progress.completionDate || !completedBookIds.has(progress.bookId)){
            return;
        }

        const date = new Date(`${progress.completionDate}T00:00:00`);
        if(Number.isNaN(date.getTime()) || date.getFullYear() !== currentYear){
            return;
        }

        const month = date.getMonth();
        if(!monthlyBookIds.has(month)){
            monthlyBookIds.set(month, new Set<string>());
        }
        //If the same ID is added more than once, the Set keeps only one copy
        monthlyBookIds.get(month)!.add(progress.bookId);
    });

    // Count completed books for each month.index represent months from 0 to 11
    const monthlyCompletions = Array.from({ length: 12 }, (_, index) => {
            const count = monthlyBookIds.get(index)?.size ?? 0;
            return {
                month: new Date(currentYear, index).toLocaleString("en", { 
                    month: "short", //convert month into short form january -> jan
                }),
                books: count,
            };
        }
    );

    // Reading status distribution
    const statusDistribution = (Object.keys(statusLabels) as ReadingStatus[]).map((status) => ({
        name: statusLabels[status],
        value: books.filter((book) => book.status === status).length,
    }));

    // Favourite genres and book counts
    const genreCounts: Record<string, number> = {};
    books.forEach((book) => {
        const uniqueGenres = new Set(
            (book.genres ?? []).map((genre) => genre.trim())
                .filter(Boolean).map((genre) => genre.toLowerCase())
        );

        uniqueGenres.forEach((genre) => {genreCounts[genre] = (genreCounts[genre] ?? 0) + 1});
    });
    //Convert genre object into an array
    const genreStats = Object.entries(genreCounts)
        .map(([genre, count]) => ({
            genre: genre.charAt(0).toUpperCase() + genre.slice(1),
            books: count,
        }))
        .sort((a, b) => b.books - a.books); //Sorts the array in descending order

    // Cumulative completion trends
    // this calculate like completed books in jan=3, Feb=5(3(Jan)+2), March=6(3+2+1)
    let cumulativeBooks = 0;
    const completionTrends = monthlyCompletions.map((item) => {
        cumulativeBooks += item.books;
        return {
            month: item.month,
            books: cumulativeBooks,
        };
    });

    // Annual reading goal
    const validGoal = goal?.year === currentYear ? goal : null;

    const completedThisYear = getCompletedBooksForYear(books, progressRecords, currentYear);
    const goalProgress = validGoal && validGoal.targetBooks > 0
            ? Math.min(100, Math.round((completedThisYear / validGoal.targetBooks) * 100)
            ) : 0;

    const remainingBooks = validGoal ? Math.max(0, validGoal.targetBooks - completedThisYear):0;

    return {totalBooks: books.length, completedBooks, currentlyReading, wantToRead,
        totalPagesRead, monthlyCompletions, statusDistribution, genreStats,
        completionTrends, goal: validGoal, goalProgress, remainingBooks,
    };
}