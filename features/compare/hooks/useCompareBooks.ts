"use client";
import { useCallback, useEffect, useState } from "react";
import type { CompareBook } from "@/features/compare/types/compareType";
import { MAX_COMPARE_BOOKS } from "@/features/compare/types/compareType";
import {getCompareBooks, saveCompareBooks} from "@/features/compare/utils/compareStorage";

type AddBookResult = "added" | "duplicate" | "limit";

export function useCompareBooks() {
    const [books, setBooks] = useState<CompareBook[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Load comparison books and listen for changes
    useEffect(() => {
        const loadBooks = () => {
            setBooks(getCompareBooks());
        };
        loadBooks();
        setIsLoading(false);

        window.addEventListener("booknest-compare-updated", loadBooks);
        return () => {
            window.removeEventListener("booknest-compare-updated", loadBooks);
        };
    }, []);

    // Add book to comparison
    const addBook = useCallback((book: CompareBook): AddBookResult => {
        if(books.some((item) => item.key === book.key)){
            return "duplicate";
        }

        if(books.length >= MAX_COMPARE_BOOKS){
            return "limit";
        }

        const updatedBooks = [...books, book];
        setBooks(updatedBooks);
        saveCompareBooks(updatedBooks);
        return "added";
    }, [books]);

    // Remove book from comparison
    const removeBook = useCallback((key: string) => {
        const updatedBooks = books.filter((book) => book.key !== key);
        setBooks(updatedBooks);
        saveCompareBooks(updatedBooks);
    }, [books]);

    // Clear comparison
    const clearBooks = useCallback(() => {
        setBooks([]);
        saveCompareBooks([]);
    }, []);

    return {books, isLoading, addBook, removeBook, clearBooks, maxBooks: MAX_COMPARE_BOOKS};
}