//first page after login
"use client";
import { useBooksBySubject } from "@/features/books/hooks/useBooksBySubject";
import BookSection from "./BookSection";
import ContinueReading from "./ContinueReading";
import RecentlyViewed from "./RecentlyViewed";
import FeaturedBooks from "./FeaturedBooks";

export default function Home() {
    const fiction = useBooksBySubject("fiction", 10);
    const fantasy = useBooksBySubject("fantasy", 8);
    const scienceFiction = useBooksBySubject("science_fiction", 9);

    return (
        <div className="space-y-10">
            {/* Page Heading */}
            <section>
                <h1 className="text-3xl font-bold text-primary-hover">
                    Welcome to BookNest
                </h1>

                <p className="mt-2 text-olive-600">
                    Discover books, explore new stories, and build your
                    personal reading collection.
                </p>

            </section>

            {/* Featured & Popular Books */}
            <FeaturedBooks />

            {/* Continue Reading */}
            <ContinueReading />

            {/* Recently Viewed */}
            <RecentlyViewed />

            {/* Fiction Section */}
            <BookSection
                title="Fiction"
                query={fiction}
            />

            {/* Fantasy Section */}
            <BookSection
                title="Fantasy"
                query={fantasy}
            />

            {/* Science Fiction Section */}
            <BookSection
                title="Science Fiction"
                query={scienceFiction}
            />
        </div>
    );
}

