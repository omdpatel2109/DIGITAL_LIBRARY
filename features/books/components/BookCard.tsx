import Image from "next/image";
import Link from "next/link";
import { getBookCoverUrl } from "@/features/books/utils/bookUtils";
import AddToLibraryButton from "@/features/library/components/AddToLibraryButton";
import { Star } from "lucide-react";

interface BookCardProps {
    id: string;
    title: string;
    authors?: string[];
    coverId?: number;
    year?: number;
    rating?: number;
    ratingsCount?: number;
}

export default function BookCard({ id, title, authors = [], coverId, year, rating, ratingsCount }: BookCardProps) {
    const workId = id.split("/").filter(Boolean).pop() ?? id;
    return (
        <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-olive-200 bg-white transition hover:-translate-y-1 hover:shadow-md">

        {/* Book details link */}
        <Link href={`/books/${workId}`} className="flex flex-1 flex-col">
            <div className="relative aspect-[2/3] overflow-hidden bg-olive-100">
                <Image src={getBookCoverUrl(coverId, "M")} 
                    alt={`${title} book cover`} fill unoptimized 
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 180px"
                    className="object-cover transition duration-300 group-hover:scale-105"/>
            </div>

            <div className="flex-1 pt-3 px-3 pb-2 ">
                <h3 className="line-clamp-2 font-semibold text-primary">
                    {title}
                </h3>

                <p className="mt-1 line-clamp-1 text-sm text-olive-600">
                    {authors.length > 0 ? authors.join(", ") : "Unknown author"}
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
                        {rating !== undefined ? rating.toFixed(1) : "N/A"}
                    </span>

                    <span className="text-xs text-olive-500">
                        ({ratingsCount !== undefined
                            ? `${ratingsCount.toLocaleString()} ratings`
                            : "No ratings"})
                    </span>
                </div>

            </div>
        </Link>

        {/* Add to Library button */}
        <div className="flex items-center justify-end px-3 py-2">
            <AddToLibraryButton
                id={workId}
                title={title}
                authors={authors}
                coverId={coverId}
                firstPublishYear={year}
                rating={rating}
                ratingsCount={ratingsCount}
            />
        </div>
    </div>
    );
}
