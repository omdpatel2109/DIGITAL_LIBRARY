import type { LibraryBook } from "@/features/library/types/libraryType";

const LIBRARY_STORAGE_KEY = "booknest-library";
function notifyDataUpdated() {
    window.dispatchEvent(new Event("booknest-data-updated"));
}

// Get all saved books
export function getLibraryBooks(): LibraryBook[] {
    if(typeof window === "undefined"){
        return [];
    }

    try{
        const storedBooks = localStorage.getItem(LIBRARY_STORAGE_KEY);
        return storedBooks ? JSON.parse(storedBooks) : [];
    }catch(error){
        console.error("Failed to get library books:", error);
        return [];
    }
}

// Add a book to the library
export function addBookToLibrary(book: Omit<LibraryBook, "status" | "isFavorite" | "collectionIds" | "dateAdded">): LibraryBook[] {
    const books = getLibraryBooks();

    const existingBook = books.find((item) => item.id === book.id);

    if(existingBook){
        const updatedBooks = books.map((item) => item.id === book.id ? {
                ...item, ...book,
                authors: book.authors.length ? book.authors : item.authors,
                genres: book.genres?.length ? book.genres : item.genres,
                coverId: book.coverId ?? item.coverId,
                firstPublishYear: book.firstPublishYear ?? item.firstPublishYear,
                rating: book.rating ?? item.rating,
                ratingsCount: book.ratingsCount ?? item.ratingsCount,
            } : item
        );

        localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(updatedBooks));
        notifyDataUpdated();

        return updatedBooks;
    }

    const newBook: LibraryBook = {...book, status: "want-to-read",
        isFavorite: false, collectionIds: [],
        dateAdded: new Date().toISOString(),
    };

    const updatedBooks = [...books, newBook];

    localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(updatedBooks));
    notifyDataUpdated();

    return updatedBooks;
}

// Remove a book from the library
export function removeBookFromLibrary(id: string): LibraryBook[] {
    const books = getLibraryBooks();

    const updatedBooks = books.filter((book) => book.id !== id);

    localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(updatedBooks));
    notifyDataUpdated();

    return updatedBooks;
}

// Update a saved book
export function updateLibraryBook(id: string, updates: Partial<Pick<LibraryBook,
    "status" | "isFavorite" | "collectionIds" | "rating" | "ratingsCount">>): LibraryBook[] {
    const books = getLibraryBooks();

    const updatedBooks = books.map((book) =>
        book.id === id ? { ...book, ...updates } : book
    );

    localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(updatedBooks));
    notifyDataUpdated();

    return updatedBooks;
}