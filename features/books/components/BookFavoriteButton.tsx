"use client";
import { Heart } from "lucide-react";
import { useLibrary } from "@/features/library/hooks/useLibrary";

interface BookFavoriteButtonProps {
    id: string;
    title: string;
    authors?: string[];
    coverId?: number;
    firstPublishYear?: number;
}

export default function BookFavoriteButton({ id, title, authors = [], coverId, firstPublishYear}: BookFavoriteButtonProps) {
    const { books, isLoading, addBook, updateBook } = useLibrary();

    const savedBook = books.find((book) => book.id === id);
    const isFavorite = savedBook?.isFavorite ?? false;

    const handleFavorite = (event: React.MouseEvent<HTMLButtonElement>) => {
        if (isLoading) return;
        event.preventDefault();
        event.stopPropagation();
        if(!savedBook){
            addBook({ id, title, authors, coverId, firstPublishYear });
            return;
        }

        updateBook(id, { isFavorite: !isFavorite });
    };

    return (
        <button type="button" onClick={handleFavorite} disabled={isLoading}
            aria-label={ isFavorite ? "Remove from favorites" : "Add to favorites"}
            title={isFavorite ? "Remove from favorites" : "Add to favorites"}
            className={`flex h-9 w-9 items-center justify-center rounded-full border shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer ${
                isFavorite ? "border-red-200 bg-red-50/95 text-red-600 hover:bg-red-100"
                    : "border-white/70 bg-white/95 text-olive-700 hover:bg-white"}`}>
            <Heart size={18} strokeWidth={2} fill={isFavorite ? "currentColor" : "none"}/>
        </button>
    );
}
