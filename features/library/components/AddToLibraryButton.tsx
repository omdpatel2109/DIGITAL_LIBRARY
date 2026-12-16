
"use client";

import Loader from "@/components/Loader";
import { useLibrary } from "@/features/library/hooks/useLibrary";
import { Check } from "lucide-react";

interface AddToLibraryButtonProps {
    id: string;
    title: string;
    authors?: string[];
    coverId?: number;
    firstPublishYear?: number;
    rating?: number;
    ratingsCount?: number;
}

export default function AddToLibraryButton({
    id,
    title,
    authors = [],
    coverId,
    firstPublishYear,
    rating,
    ratingsCount,
}: AddToLibraryButtonProps) {
    const { books, isLoading, addBook } = useLibrary();

    const isSaved = books.some((book) => book.id === id);

    const handleAddBook = () => {
        addBook({
            id,
            title,
            authors,
            coverId,
            firstPublishYear,
            rating,
            ratingsCount,
        });
    };

    if (isLoading) {
        return <Loader />;
    }

    return (
        <button
            type="button"
            onClick={handleAddBook}
            disabled={isSaved}
            className={`flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                isSaved
                    ? "cursor-not-allowed border border-green-300/50 bg-green-100 text-green-700"
                    : "cursor-pointer bg-primary text-white hover:bg-primary-hover"
            }`}
        >
            {isSaved ? (
                <>
                    <Check className="h-4 w-4" />
                    Added to Library
                </>
            ) : (
                "Add to Library"
            )}
        </button>
    );
}
