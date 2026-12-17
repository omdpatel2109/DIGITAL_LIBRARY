
import Image from "next/image";
import Link from "next/link";
import { getBookCoverUrl } from "@/features/books/utils/bookUtils";
import AddToLibraryButton from "@/features/library/components/AddToLibraryButton";
import { Star } from "lucide-react";
import BookFavoriteButton from "./BookFavoriteButton";

interface BookCardProps {
    id: string;
    title: string;
    authors?: string[];
    coverId?: number;
    year?: number;
    rating?: number;
    ratingsCount?: number;
    viewMode?: "grid" | "list";
}

export default function BookCard({
    id,
    title,
    authors = [],
    coverId,
    year,
    rating,
    ratingsCount,
    viewMode = "grid",
}: BookCardProps) {
    const workId = id.split("/").filter(Boolean).pop() ?? id;

    const isListView = viewMode === "list";

    return (
        <div
            className={`group flex overflow-hidden rounded-xl border border-olive-200 bg-white transition hover:shadow-md ${
                isListView
                    ? "flex-row items-center"
                    : "h-full flex-col hover:-translate-y-1"
            }`}
        >
            {/* Book details link */}
            <Link
                href={`/books/${workId}`}
                className={`flex flex-1 ${
                    isListView ? "flex-row items-center" : "flex-col"
                }`}
            >
                {/* Book Cover */}
                <div
                    className={`relative overflow-hidden bg-olive-100 ${
                        isListView
                            ? "aspect-[2/3] w-24 shrink-0 sm:w-32"
                            : "aspect-[2/3] w-full"
                    }`}
                >
                    <Image
                        src={getBookCoverUrl(coverId, "M")}
                        alt={`${title} book cover`}
                        fill
                        unoptimized
                        sizes={
                            isListView
                                ? "128px"
                                : "(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 180px"
                        }
                        className="object-cover transition duration-300 group-hover:scale-105"
                    />

                    {/* Action Buttons on Book Cover */}
                    <div className="absolute bottom-2 right-2 z-10 flex items-center gap-2">
                        <AddToLibraryButton
                            id={workId}
                            title={title}
                            authors={authors}
                            coverId={coverId}
                            firstPublishYear={year}
                            rating={rating}
                            ratingsCount={ratingsCount}
                        />

                        <BookFavoriteButton
                            id={workId}
                            title={title}
                            authors={authors}
                            coverId={coverId}
                        />
                    </div>
                </div>

                {/* Book Information */}
                <div
                    className={`flex flex-1 flex-col ${
                        isListView
                            ? "justify-center p-3 sm:p-4"
                            : "pt-3 px-3 pb-2"
                    }`}>
                    <h3 className="line-clamp-2 font-semibold text-primary">
                        {title}
                    </h3>

                    <p className="mt-1 line-clamp-1 text-sm text-olive-600">
                        {authors.length > 0
                            ? authors.join(", ")
                            : "Unknown author"}
                    </p>

                    <p className="mt-1 text-xs text-olive-500">
                        Published: {year ?? "Year unavailable"}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-1 text-sm">
                        <Star
                            size={15}
                            className="fill-yellow-400 text-yellow-500"
                        />

                        <span className="font-medium text-primary">
                            {rating !== undefined
                                ? rating.toFixed(1)
                                : "N/A"}
                        </span>

                        <span className="text-xs text-olive-500">
                            ({ratingsCount !== undefined
                                ? `${ratingsCount.toLocaleString()} ratings`
                                : "No ratings"})
                        </span>
                    </div>
                </div>
            </Link>
        </div>
    );
}