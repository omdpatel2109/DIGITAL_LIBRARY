// "use client";
// import { Bookmark } from "lucide-react";
// import { useLibrary } from "@/features/library/hooks/useLibrary";

// interface AddToLibraryButtonProps {
//     id: string;
//     title: string;
//     authors?: string[];
//     coverId?: number;
//     firstPublishYear?: number;
//     rating?: number;
//     ratingsCount?: number;
//     genres?: string[];
// }

//     export default function AddToLibraryButton({id, title, authors = [], coverId, firstPublishYear, rating, ratingsCount, genres = [] }: AddToLibraryButtonProps) {
//         const { books, isLoading, addBook, removeBook } = useLibrary();
//         const isSaved = books.some((book) => book.id === id);

//         const handleToggleLibrary = (event: React.MouseEvent<HTMLButtonElement>) => {
//         event.preventDefault();
//         event.stopPropagation();

//         if (isLoading) return;

//         if(isSaved){
//             removeBook(id);
//         }else{
//             addBook({id, title, authors, coverId, firstPublishYear, rating, ratingsCount, genres});
//             window.dispatchEvent(new Event("book-added"));
//         }
//     };

//     return (
//         <button type="button" onClick={handleToggleLibrary} disabled={isLoading}
//             aria-label={isSaved ? "Remove from library" : "Add to library"}
//             title={isSaved ? "Remove from library" : "Add to library"}
//             className={`flex h-8 w-8 items-center justify-center rounded-full border shadow-md backdrop-blur-sm transition-all duration-200 cursor-pointer ${
//                 isSaved ? "border-olive-400 bg-olive-100/95 text-primary hover:scale-110 hover:bg-olive-100 hover:text-olive-600"
//                     : "border-olive-400 bg-olive-100/95 text-olive-800 hover:scale-110 hover:bg-white"
//             }`}>
//             <Bookmark size={16} strokeWidth={2} fill={isSaved ? "currentColor" : "none"}/>
//         </button>
//     );
// }

"use client";

import { useState } from "react";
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
    genres?: string[];
}

export default function AddToLibraryButton({
    id, title, authors = [], coverId, firstPublishYear,
    rating, ratingsCount, genres = []
}: AddToLibraryButtonProps) {
    const { books, isLoading, addBook, removeBook } = useLibrary();
    const [isUpdating, setIsUpdating] = useState(false);

    const isSaved = books.some((book) => book.id === id);

    const handleToggleLibrary = async (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        event.stopPropagation();

        if (isLoading || isUpdating) return;

        setIsUpdating(true);

        try {
            if (isSaved) {
                await removeBook(id);
            } else {
                await addBook({
                    id, title, authors, coverId,
                    firstPublishYear, rating, ratingsCount, genres
                });

                window.dispatchEvent(new Event("book-added"));
            }
        } catch (error) {
            console.error("Failed to update library:", error);
        } finally {
            setIsUpdating(false);
        }
    };

    return (
        <button type="button" onClick={handleToggleLibrary}
            disabled={isLoading || isUpdating}
            aria-label={isSaved ? "Remove from library" : "Add to library"}
            title={isSaved ? "Remove from library" : "Add to library"}
            className={`flex h-8 w-8 items-center justify-center rounded-full border shadow-md backdrop-blur-sm transition-all duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
                isSaved
                    ? "border-olive-400 bg-olive-100/95 text-primary hover:scale-110 hover:bg-olive-100 hover:text-olive-600"
                    : "border-olive-400 bg-olive-100/95 text-olive-800 hover:scale-110 hover:bg-white"
            }`}>
            <Bookmark size={16} strokeWidth={2}
                fill={isSaved ? "currentColor" : "none"}/>
        </button>
    );
}
