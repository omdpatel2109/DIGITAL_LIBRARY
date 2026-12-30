import Image from "next/image";
import Link from "next/link";
import { getBookCoverUrl } from "@/features/books/utils/bookUtils";
import AddToLibraryButton from "@/features/library/components/AddToLibraryButton";
import { Star } from "lucide-react";
import BookFavoriteButton from "./BookFavoriteButton";
import CompareBookButton from "@/features/compare/components/CompareBookButton";

interface BookCardProps {
    id: string;
    title: string;
    authors?: string[];
    coverId?: number;
    year?: number;
    rating?: number;
    ratingsCount?: number;
    genres?: string[];
    viewMode?: "grid" | "list";
}

export default function BookCard({id, title, authors = [], coverId, year, rating, ratingsCount,viewMode = "grid", genres = []}: BookCardProps) {
    const workId = id.split("/").filter(Boolean).pop() ?? id;
    const isListView = viewMode === "list";

    const bookActions = (
        <>
            <CompareBookButton
                book={{key: `/works/${workId}`,
                    title,
                    author_name: authors,
                    cover_i: coverId,
                    first_publish_year: year,
                    ratings_average: rating,
                    ratings_count: ratingsCount,
                    subject: genres,
                }}
            />

            <AddToLibraryButton
                id={workId}
                title={title}
                authors={authors}
                coverId={coverId}
                firstPublishYear={year}
                rating={rating}
                ratingsCount={ratingsCount}
                genres={genres}
            />

            <BookFavoriteButton
                id={workId}
                title={title}
                authors={authors}
                coverId={coverId}
                firstPublishYear={year}
                genres={genres}
            />
        </>
    );

    // Compact table-like List View
    if(isListView){
        return (
            <div className="grid grid-cols-3 items-center gap-3 rounded-lg border border-olive-200 bg-white px-3 py-2 transition hover:bg-olive-50 hover:shadow-sm sm:grid-cols-5 sm:gap-4 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800">

                {/* Cover + Title */}
                <div className="flex min-w-0 items-center gap-2">
                    <Link href={`/books/${workId}`} className="relative h-20 w-14 shrink-0 overflow-hidden rounded bg-olive-100 dark:bg-slate-800">
                        <Image src={getBookCoverUrl(coverId, "M")} alt={`${title} book cover`}
                            fill unoptimized sizes="40px" className="object-cover"/>
                    </Link>

                    <Link href={`/books/${workId}`} className="min-w-0">
                        <h3 className="line-clamp-2 text-sm font-semibold text-primary hover:text-olive-700 dark:text-olive-200 dark:hover:text-olive-100">
                            {title}
                        </h3>
                    </Link>
                </div>

                {/* Author */}
                <p className="hidden truncate text-sm text-olive-600 sm:block dark:text-slate-300 font-semibold">
                    {authors.length > 0 ? authors.join(", ") : "Unknown author"}
                </p>

                {/* Year */}
                <p className="hidden text-sm text-olive-600 sm:block dark:text-slate-300">
                    {year ?? "N/A"}
                </p>

                {/* Rating */}
                <div className="hidden items-center gap-1 text-sm sm:flex">
                    <Star size={14} className="shrink-0 fill-yellow-400 text-yellow-500"/>
                    <span className="font-medium text-primary dark:text-olive-200">
                        {rating != null ? rating.toFixed(1) : "Not rated yet"}
                    </span>
                    <span className="text-xs text-olive-500 dark:text-slate-400">
                        {ratingsCount != null && ratingsCount > 0
                        ? `(${ratingsCount.toLocaleString()} ratings)`
                        : "(No ratings yet)"}
                    </span>
                </div>

                {/* Actions */}
                <div className="col-start-3 row-start-1 flex items-center justify-end gap-1 sm:col-auto sm:row-auto sm:justify-center">
                    {bookActions}
                </div>

                {/* Mobile Metadata */}
                <div className="col-start-2 row-start-2 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 sm:hidden">
                    <span className="max-w-full truncate text-xs text-olive-600 dark:text-slate-400">
                        {authors.length > 0 ? authors.join(", ") : "Unknown author"}
                    </span>

                    <span className="text-xs text-olive-500 dark:text-slate-400">
                        {year ?? "Year unavailable"}
                    </span>

                    <span className="flex items-center gap-1 text-xs text-primary dark:text-olive-200">
                        <Star size={12} className="fill-yellow-400 text-yellow-500"/>
                        {rating != null ? rating.toFixed(1) : "N/A"}
                    </span>
                </div>
            </div>
        );
    }

    // Existing Grid View
    return (
        <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-olive-200 bg-white transition hover:-translate-y-1 hover:shadow-md dark:border-slate-700 dark:bg-slate-900">
            {/* Book Cover */}
            <div className="relative aspect-[2/3] w-full overflow-hidden bg-olive-100 dark:bg-slate-800">

                <Link href={`/books/${workId}`} className="absolute inset-0">
                    <Image src={getBookCoverUrl(coverId, "M")} alt={`${title} book cover`}
                        fill unoptimized
                        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 180px"
                        className="object-cover transition duration-300 group-hover:scale-105"/>
                </Link>

                {/* Action Buttons - Bottom Right */}
                <div className="absolute bottom-2 right-2 z-10 flex items-center gap-2">
                    {bookActions}
                </div>
            </div>

            {/* Book Information */}
            <Link href={`/books/${workId}`} className="flex flex-1 flex-col px-3 pb-3 pt-3">
                <h3 className="line-clamp-2 font-semibold text-primary dark:text-olive-300">
                    {title}
                </h3>
                <p className="mt-1 line-clamp-1 text-sm text-olive-600 dark:text-olive-300">
                    {authors.length > 0 ? authors.join(", ") : "Unknown author"}
                </p>
                <p className="mt-1 text-xs text-olive-500 dark:text-slate-400">
                    Published: {year ?? "Year unavailable"}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-1 text-sm">
                    <Star size={15} className="fill-yellow-400 text-yellow-500" />
                    <span className="font-medium text-primary dark:text-olive-300">
                        {rating != null ? rating.toFixed(1) : "N/A"}
                    </span>

                    <span className="text-xs text-olive-500 dark:text-slate-400">
                        ({ratingsCount != null ? `${ratingsCount.toLocaleString()} ratings` : "No ratings"})
                    </span>
                </div>
            </Link>
        </div>
    );
}