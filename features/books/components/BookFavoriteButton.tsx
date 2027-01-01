// "use client";
// import { Heart } from "lucide-react";
// import { useLibrary } from "@/features/library/hooks/useLibrary";

// interface BookFavoriteButtonProps {
//     id: string;
//     title: string;
//     authors?: string[];
//     coverId?: number;
//     firstPublishYear?: number;
//     genres?: string[];
// }

// export default function BookFavoriteButton({id, title, authors = [], coverId, firstPublishYear,genres = []}: BookFavoriteButtonProps) {
//     const { books, isLoading, addBook, updateBook } = useLibrary();
//     const savedBook = books.find((book) => book.id === id);
//     const isFavorite = savedBook?.isFavorite ?? false;
//     const handleFavorite = (event: React.MouseEvent<HTMLButtonElement>) => {
//         event.preventDefault();
//         event.stopPropagation();
//         if (isLoading) return;

//         if(!savedBook){
//             addBook({id, title, authors, coverId, firstPublishYear, genres,});
//             updateBook(id, { isFavorite: true });
//             window.dispatchEvent(new Event("favorite-added"));
//             return;
//         }
//         updateBook(id, { isFavorite: !isFavorite });
//         if(!isFavorite){
//             window.dispatchEvent(new Event("favorite-added"));
//         }
//     };

//     return (
//         <button type="button" onClick={handleFavorite} disabled={isLoading}
//             aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
//             title={isFavorite ? "Remove from favorites" : "Add to favorites"}
//             className={`flex h-8 w-8 items-center justify-center rounded-full border shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer ${
//                 isFavorite ? "border-red-300 bg-red-100 text-red-600 hover:bg-red-100"
//                     : "border-red-300 bg-red-100 text-red-700 hover:bg-red-200"}`}>
//             <Heart size={16} strokeWidth={2} fill={isFavorite ? "currentColor" : "none"}/>
//         </button>
//     );
// }

"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { useLibrary } from "@/features/library/hooks/useLibrary";

interface BookFavoriteButtonProps {
    id: string;
    title: string;
    authors?: string[];
    coverId?: number;
    firstPublishYear?: number;
    genres?: string[];
}

export default function BookFavoriteButton({
    id, title, authors = [], coverId, firstPublishYear, genres = []
}: BookFavoriteButtonProps) {
    const { books, isLoading, addBook, updateBook } = useLibrary();
    const [isUpdating, setIsUpdating] = useState(false);

    const savedBook = books.find((book) => book.id === id);
    const isFavorite = savedBook?.isFavorite ?? false;

    const handleFavorite = async (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        event.stopPropagation();

        if (isLoading || isUpdating) return;

        setIsUpdating(true);

        try {
            if (!savedBook) {
                await addBook({
                    id, title, authors, coverId, firstPublishYear, genres,
                });

                await updateBook(id, { isFavorite: true });

                window.dispatchEvent(new Event("favorite-added"));
                return;
            }

            await updateBook(id, { isFavorite: !isFavorite });

            if (!isFavorite) {
                window.dispatchEvent(new Event("favorite-added"));
            }
        } catch (error) {
            console.error("Failed to update favorite:", error);
        } finally {
            setIsUpdating(false);
        }
    };

    return (
        <button type="button" onClick={handleFavorite}
            disabled={isLoading || isUpdating}
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            title={isFavorite ? "Remove from favorites" : "Add to favorites"}
            className={`flex h-8 w-8 items-center justify-center rounded-full border shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer ${
                isFavorite
                    ? "border-red-300 bg-red-100 text-red-600 hover:bg-red-100"
                    : "border-red-300 bg-red-100 text-red-700 hover:bg-red-200"
            }`}>
            <Heart size={16} strokeWidth={2}
                fill={isFavorite ? "currentColor" : "none"}/>
        </button>
    );
}
