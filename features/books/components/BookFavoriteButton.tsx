
"use client";

import { Heart } from "lucide-react";
import Loader from "@/components/Loader";
import { useLibrary } from "@/features/library/hooks/useLibrary";

interface BookFavoriteButtonProps {
    id: string;
    title: string;
    authors?: string[];
    coverId?: number;
    firstPublishYear?: number;
}

export default function BookFavoriteButton({
    id,
    title,
    authors = [],
    coverId,
    firstPublishYear,
}: BookFavoriteButtonProps) {
    const { books, isLoading, addBook, updateBook } = useLibrary();

    const savedBook = books.find((book) => book.id === id);
    const isFavorite = savedBook?.isFavorite ?? false;

    const handleFavorite = () => {
        if (!savedBook) {
            addBook({
                id,
                title,
                authors,
                coverId,
                firstPublishYear,
            });

            // Mark the newly added book as favorite
            updateBook(id, { isFavorite: true });
            return;
        }

        updateBook(id, {
            isFavorite: !isFavorite,
        });
    };

    if (isLoading) return <Loader />;

    return (
        <button
            type="button"
            onClick={handleFavorite}
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            aria-pressed={isFavorite}
            className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-2 font-medium transition cursor-pointer ${
                isFavorite
                    ? "border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
                    : "border-olive-200 bg-white text-olive-700 hover:bg-olive-100"
            }`}
        >
            <Heart
                size={18}
                fill={isFavorite ? "currentColor" : "none"}
            />
            {isFavorite ? "Remove Favorite" : "Add to Favorites"}
        </button>
    );
}
