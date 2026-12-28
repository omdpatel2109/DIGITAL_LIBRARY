"use client";
import { GitCompareArrows } from "lucide-react";
import type { CompareBook } from "@/features/compare/types/compareType";
import { useCompareBooks } from "@/features/compare/hooks/useCompareBooks";

interface CompareBookButtonProps {
    book: CompareBook;
}

export default function CompareBookButton({ book }: CompareBookButtonProps) {
    const { books, addBook, isLoading } = useCompareBooks();
    const isAdded = books.some((item) => item.key === book.key);
    const handleAdd = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        event.stopPropagation();

        if (isLoading || isAdded) return;
        const result = addBook(book);
        if(result === "added"){
            window.dispatchEvent(new Event("compare-added"));
        }
    };

    return (
        <button type="button" onClick={handleAdd} disabled={isLoading || isAdded}
            aria-label={isAdded ? "Already in comparison" : "Add to comparison"}
            title={isAdded ? "Already in comparison" : "Add to comparison"}
            className={`flex h-8 w-8 items-center justify-center rounded-full border shadow-md transition cursor-pointer hover:scale-110 ${
                isAdded ? "border-olive-400 bg-olive-200 text-primary hover:scale-110"
                    : "border-olive-400 bg-white text-olive-700 hover:bg-olive-100"
            } disabled:cursor-not-allowed`}>
            <GitCompareArrows size={16} />
        </button>
    );
}