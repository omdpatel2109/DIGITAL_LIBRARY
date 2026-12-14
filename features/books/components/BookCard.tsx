import Image from "next/image";
import Link from "next/link";
import { getBookCoverUrl } from "@/features/books/utils/bookUtils";

interface BookCardProps {
    id: string;
    title: string;
    authors?: string[];
    coverId?: number;
    year?: number;
}

export default function BookCard({id, title, authors = [], coverId, year}: BookCardProps) {
    return (
        <Link href={`/books/${id}`}
            className="group block overflow-hidden rounded-xl border border-olive-200 bg-white transition hover:-translate-y-1 hover:shadow-md">
            <div className="relative aspect-[2/3] overflow-hidden bg-olive-100">
                <Image src={getBookCoverUrl(coverId, "M")}
                    alt={`${title} book cover`}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 180px"
                    className="object-cover transition duration-300 group-hover:scale-105"
                />
            </div>

            <div className="p-3">
                <h3 className="line-clamp-2 font-semibold text-olive-800">
                    {title}
                </h3>

                <p className="mt-1 line-clamp-1 text-sm text-olive-600">
                    {authors.length > 0 ? authors.join(", ") : "Unknown author"}
                </p>

                {year && (
                    <p className="mt-1 text-xs text-olive-500">
                        Published: {year}
                    </p>
                )}
            </div>
        </Link>
    );
}