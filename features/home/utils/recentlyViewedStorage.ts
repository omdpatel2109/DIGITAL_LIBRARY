import type { RecentlyViewedBook } from "@/features/home/types/homeTypes";

const RECENTLY_VIEWED_KEY = "booknest-recently-viewed";

const MAX_RECENT_BOOKS = 10;

// Get recently viewed books
export function getRecentlyViewedBooks(): RecentlyViewedBook[] {
    if(typeof window === "undefined"){
        return [];
    }

    try{
        const storedBooks = localStorage.getItem(RECENTLY_VIEWED_KEY);

        return storedBooks ? JSON.parse(storedBooks) : [];
    }catch(error){
        console.error("Failed to get recently viewed books:", error);
        return [];
    }
}

// Save recently viewed book

export function addRecentlyViewedBook(
    book: Omit<RecentlyViewedBook, "viewedAt">
): RecentlyViewedBook[] {
    if (typeof window === "undefined") {
        return [];
    }

    try {
        const books = getRecentlyViewedBooks();

        // Remove the existing entry to prevent duplicates
        const filteredBooks = books.filter(
            (item) => item.id !== book.id
        );

        const newBook: RecentlyViewedBook = {
            ...book,
            viewedAt: new Date().toISOString(),
        };

        // Add the latest viewed book at the beginning
        const updatedBooks = [
            newBook,
            ...filteredBooks,
        ].slice(0, MAX_RECENT_BOOKS);

        localStorage.setItem(
            RECENTLY_VIEWED_KEY,
            JSON.stringify(updatedBooks)
        );

        return updatedBooks;
    } catch (error) {
        console.error("Failed to save recently viewed book:", error);
        return [];
    }
}
