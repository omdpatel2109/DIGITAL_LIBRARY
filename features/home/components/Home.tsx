
"use client";

import { useEffect, useState } from "react";
import { useBooksBySubject } from "@/features/books/hooks/useBooksBySubject";
import BookSection from "./BookSection";
import ContinueReading from "./ContinueReading";
import RecentlyViewed from "./RecentlyViewed";
import FeaturedBooks from "./FeaturedBooks";
import RecommendedBooks from "./RecommendedBooks";
import SuccessMessage from "@/components/SuccessMessage";

export default function Home() {
    const [successMessage, setSuccessMessage] = useState("");

    const fiction = useBooksBySubject("fiction", 10);
    const fantasy = useBooksBySubject("fantasy", 8);
    const scienceFiction = useBooksBySubject("science_fiction", 8);

    useEffect(() => {
        const handleBookAdded = () => {
            setSuccessMessage("Book added to your library successfully!");
        };

        const handleFavoriteAdded = () => {
            setSuccessMessage("Book added to your favorites successfully!");
        };

        const handleCompareAdded = () => {
            setSuccessMessage("Book added to compare successfully!");
        };

        window.addEventListener("book-added", handleBookAdded);
        window.addEventListener("favorite-added", handleFavoriteAdded);
        window.addEventListener("compare-added", handleCompareAdded);

        return () => {
            window.removeEventListener("book-added", handleBookAdded);
            window.removeEventListener("favorite-added", handleFavoriteAdded);
            window.removeEventListener("compare-added", handleCompareAdded);
        };
    }, []);

    return (
        <div className="space-y-5">
            <SuccessMessage
                message={successMessage}
                isVisible={!!successMessage}
                onClose={() => setSuccessMessage("")}
            />

            <section>
                <h1 className="text-3xl font-bold text-primary-hover dark:text-olive-200">
                    Welcome to BookNest
                </h1>

                <p className="mt-2 text-primary dark:text-olive-400">
                    Discover books, explore new stories, and build your
                    personal reading collection.
                </p>
            </section>

            <FeaturedBooks />
            <RecommendedBooks />
            <ContinueReading />
            <RecentlyViewed />

            <BookSection title="Fiction" query={fiction} />
            <BookSection title="Fantasy" query={fantasy} />
            <BookSection title="Science Fiction" query={scienceFiction} />
        </div>
    );
}
