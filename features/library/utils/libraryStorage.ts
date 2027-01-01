// import type { LibraryBook } from "@/features/library/types/libraryType";

// const LIBRARY_STORAGE_KEY = "booknest-library";
// function notifyDataUpdated() {
//     window.dispatchEvent(new Event("booknest-data-updated"));
// }

// // Get all saved books
// export function getLibraryBooks(): LibraryBook[] {
//     if(typeof window === "undefined"){
//         return [];
//     }

//     try{
//         const storedBooks = localStorage.getItem(LIBRARY_STORAGE_KEY);
//         return storedBooks ? JSON.parse(storedBooks) : [];
//     }catch(error){
//         console.error("Failed to get library books:", error);
//         return [];
//     }
// }

// // Add a book to the library
// export function addBookToLibrary(book: Omit<LibraryBook, "status" | "isFavorite" | "collectionIds" | "dateAdded">): LibraryBook[] {
//     const books = getLibraryBooks();

//     const existingBook = books.find((item) => item.id === book.id);

//     if(existingBook){
//         const updatedBooks = books.map((item) => item.id === book.id ? {
//                 ...item, ...book,
//                 authors: book.authors.length ? book.authors : item.authors,
//                 genres: book.genres?.length ? book.genres : item.genres,
//                 coverId: book.coverId ?? item.coverId,
//                 firstPublishYear: book.firstPublishYear ?? item.firstPublishYear,
//                 rating: book.rating ?? item.rating,
//                 ratingsCount: book.ratingsCount ?? item.ratingsCount,
//             } : item
//         );

//         localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(updatedBooks));
//         notifyDataUpdated();

//         return updatedBooks;
//     }

//     const newBook: LibraryBook = {...book, status: "want-to-read",
//         isFavorite: false, collectionIds: [],
//         dateAdded: new Date().toISOString(),
//     };

//     const updatedBooks = [...books, newBook];

//     localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(updatedBooks));
//     notifyDataUpdated();

//     return updatedBooks;
// }

// // Remove a book from the library
// export function removeBookFromLibrary(id: string): LibraryBook[] {
//     const books = getLibraryBooks();

//     const updatedBooks = books.filter((book) => book.id !== id);

//     localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(updatedBooks));
//     notifyDataUpdated();

//     return updatedBooks;
// }

// // Update a saved book
// export function updateLibraryBook(id: string, updates: Partial<Pick<LibraryBook,
//     "status" | "isFavorite" | "collectionIds" | "rating" | "ratingsCount">>): LibraryBook[] {
//     const books = getLibraryBooks();

//     const updatedBooks = books.map((book) =>
//         book.id === id ? { ...book, ...updates } : book
//     );

//     localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(updatedBooks));
//     notifyDataUpdated();

//     return updatedBooks;
// }

import type { LibraryBook } from "@/features/library/types/libraryType";

const API_URL = "/api/library";

// Get authentication token
function getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem("access_token");

    if (!token) {
        throw new Error("Authentication token not found. Please log in.");
    }

    return {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
    };
}

// Handle API errors
async function handleResponse(response: Response) {
    if (!response.ok) {
        const error = await response.json().catch(() => null);
        throw new Error(error?.message || "Something went wrong.");
    }

    return response.json();
}

// Get all saved books from MongoDB
export async function getLibraryBooks(): Promise<LibraryBook[]> {
    const response = await fetch(API_URL, {
        method: "GET",
        headers: getAuthHeaders(),
        cache: "no-store",
    });

    const data = await handleResponse(response);

    return data.books;
}

// Add a book to MongoDB
export async function addBookToLibrary(
    book: Omit<LibraryBook, "status" | "isFavorite" | "collectionIds" | "dateAdded">
): Promise<LibraryBook[]> {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(book),
    });

    await handleResponse(response);

    const updatedBooks = await getLibraryBooks();

    return updatedBooks;
}

// Remove a book from MongoDB
export async function removeBookFromLibrary(id: string): Promise<LibraryBook[]> {
    const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
    });

    await handleResponse(response);

    const updatedBooks = await getLibraryBooks();

    return updatedBooks;
}

// Update a saved book in MongoDB
export async function updateLibraryBook(
    id: string,
    updates: Partial<Pick<LibraryBook,
        "status" | "isFavorite" | "collectionIds" | "rating" | "ratingsCount"
    >>
): Promise<LibraryBook[]> {
    const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify(updates),
    });

    await handleResponse(response);

    const updatedBooks = await getLibraryBooks();

    return updatedBooks;
}
