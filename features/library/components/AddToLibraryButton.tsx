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
}

export default function AddToLibraryButton({id, title, authors = [], coverId, firstPublishYear}: AddToLibraryButtonProps) {
    const { books, isLoading, addBook } = useLibrary();
    const isSaved = books.some((book) => book.id === id);

    const handleAddBook = () => {
        addBook({ id, title, authors, coverId, firstPublishYear });
    };

    if(isLoading){
        return (
            <Loader />
        );
    }

    return (
        <button type="button" onClick={handleAddBook} disabled={isSaved}
            className={`flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${ isSaved ? "cursor-not-allowed bg-green-100 text-green-700 border border-green-300/50"
                : "bg-primary text-white hover:bg-primary-hover cursor-pointer"}`}>
            {isSaved ? <> <Check className="h-4 w-4"/> Added to Library </> : "Add to Library"}
        </button>
    );
}
