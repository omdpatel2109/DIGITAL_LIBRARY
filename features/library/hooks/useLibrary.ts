// "use client";
// import { useCallback, useEffect, useState } from "react";
// import type { LibraryBook } from "@/features/library/types/libraryType";
// import {getLibraryBooks, addBookToLibrary, removeBookFromLibrary, updateLibraryBook} from "@/features/library/utils/libraryStorage";

// export function useLibrary() {
//     const [books, setBooks] = useState<LibraryBook[]>([]);
//     const [isLoading, setIsLoading] = useState(true);

//     // Load books and listen for library changes.
//     useEffect(() => {
//         const loadBooks = () => {
//             setBooks(getLibraryBooks());
//         };
//         loadBooks();
//         setIsLoading(false);
//         window.addEventListener("booknest-data-updated", loadBooks);
//         return () => {
//             window.removeEventListener("booknest-data-updated", loadBooks);
//         };
//     }, []);

//     // Add a book
//     // useCallback :- It prevents React from creating a new function every time a component re-renders, unless one of its dependencies change
//     const addBook = useCallback((book: Omit<LibraryBook, "status" | "isFavorite" | "collectionIds" | "dateAdded">) => {
//         const updatedBooks = addBookToLibrary(book);
//         setBooks(updatedBooks);
//     }, []);

//     // Remove a book
//     const removeBook = useCallback((id: string) => {
//         const updatedBooks = removeBookFromLibrary(id);
//         setBooks(updatedBooks);
//     }, []);

//     // Update a book
//     const updateBook = useCallback((id: string, updates: Partial<Pick<LibraryBook, "status" | "isFavorite" | "collectionIds">>) => {
//         const updatedBooks = updateLibraryBook(id, updates);
//         setBooks(updatedBooks);
//     }, []);

//     return {books, isLoading, addBook, removeBook, updateBook};
// }

"use client";

import { useCallback, useEffect, useState } from "react";
import type { LibraryBook } from "@/features/library/types/libraryType";
import {
    getLibraryBooks,
    addBookToLibrary,
    removeBookFromLibrary,
    updateLibraryBook,
} from "@/features/library/utils/libraryStorage";

export function useLibrary() {
    const [books, setBooks] = useState<LibraryBook[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Load books from MongoDB
    const loadBooks = useCallback(async () => {
        try {
            const savedBooks = await getLibraryBooks();
            setBooks(savedBooks);
        } catch (error) {
            console.error("Failed to load library books:", error);
            setBooks([]);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Load books when the component mounts
    useEffect(() => {
        loadBooks();
    }, [loadBooks]);

    // Add a book
    const addBook = useCallback(async (
        book: Omit<LibraryBook, "status" | "isFavorite" | "collectionIds" | "dateAdded">
    ) => {
        const updatedBooks = await addBookToLibrary(book);
        setBooks(updatedBooks);
    }, []);

    // Remove a book
    const removeBook = useCallback(async (id: string) => {
        const updatedBooks = await removeBookFromLibrary(id);
        setBooks(updatedBooks);
    }, []);

    // Update a book
    const updateBook = useCallback(async (
        id: string,
        updates: Partial<Pick<LibraryBook, "status" | "isFavorite" | "collectionIds">>
    ) => {
        const updatedBooks = await updateLibraryBook(id, updates);
        setBooks(updatedBooks);
    }, []);

    return {
        books,
        isLoading,
        addBook,
        removeBook,
        updateBook,
    };
}
