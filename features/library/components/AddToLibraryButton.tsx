"use client";
import { Bookmark } from "lucide-react";
import { useLibrary } from "@/features/library/hooks/useLibrary";

interface AddToLibraryButtonProps {
    id: string;
    title: string;
    authors?: string[];
    coverId?: number;
    firstPublishYear?: number;
    rating?: number;
    ratingsCount?: number;
}

export default function AddToLibraryButton({id, title, authors = [], coverId, firstPublishYear, rating, ratingsCount}: AddToLibraryButtonProps) {
    const { books, isLoading, addBook } = useLibrary();

    const isSaved = books.some((book) => book.id === id);

    const handleAddBook = () => {
        if (isLoading || isSaved) return;

        addBook({ id, title, authors, coverId, firstPublishYear, rating, ratingsCount });
    };

    return (
        <button type="button" onClick={handleAddBook} disabled={isLoading || isSaved}
            aria-label={isSaved ? "Already in your library" : "Add to library"}
            title={isSaved ? "Already in your library" : "Add to library"}
            className={`flex h-9 w-9 items-center justify-center rounded-full border shadow-md backdrop-blur-sm transition-all duration-200 ${
                isSaved ? "cursor-not-allowed border-olive-400 bg-olive-100/95 text-primary"
                    : "cursor-pointer border-white/70 bg-white/95 text-olive-800 hover:scale-110 hover:bg-white active:scale-95"}`}>
            <Bookmark size={18} strokeWidth={2} fill={isSaved ? "currentColor" : "none"}/>
        </button>
    );
}