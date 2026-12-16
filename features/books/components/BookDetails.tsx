"use client";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Loader from "@/components/Loader";
import AddToLibraryButton from "@/features/library/components/AddToLibraryButton";
import { useBookDetails } from "@/features/books/hooks/useBookDetails";
import { getBookCoverUrl } from "@/features/books/utils/bookUtils";
import { useBookAuthors } from "@/features/books/hooks/useBookAuthors";
import BookEditions from "@/features/books/components/BookEditions";
import SimilarBooks from "@/features/books/components/SimilarBooks";
import BookFavoriteButton from "@/features/books/components/BookFavoriteButton";
import { useBookEditions } from "@/features/books/hooks/useBookEditions";
import { useEffect } from "react";
import { addRecentlyViewedBook } from "@/features/home/utils/recentlyViewedStorage";

export default function BookDetails(){
    const params = useParams<{ id: string }>();
    const workId = params.id;
    const { data: book, isLoading, isError } = useBookDetails(workId);
    const { authorNames, isLoading: authorsLoading } = useBookAuthors(book?.authors ?? []);
    const { data: editions } = useBookEditions(workId);

    const firstEdition = editions?.entries?.[0];

    const description = typeof book?.description === "string" ? book.description : book?.description?.value;
    const coverId = book?.covers?.[0];

    // Save recently viewed book
    useEffect(() => {
        if (!book || !workId) return;

        addRecentlyViewedBook({
            id: workId,
            title: book.title,
            authors: authorNames,
            coverId,
        });
    }, [workId, book, authorNames, coverId]);

    if(isLoading){
        return <Loader />;
    }

        if(isError || !book){
        return (
            <div className="">
                <p className="text-red-600">
                    Failed to load book details.
                </p>

                <Link href="/home" className="mt-4 inline-block text-primary">
                    Back to Home
                </Link>
            </div>
        );
    }

    return (
        <div className="">
            {/* Back button */}
            <Link href="/home"
                className="mb-6 inline-flex items-center gap-2 text-primary hover:underline">
                <ArrowLeft size={18} />
                Back to Home
            </Link>

            {/* Book information */}
            <div className="grid gap-8 md:grid-cols-[250px_1fr]">

                {/* Book cover */}
                <div className="relative aspect-[2/3] w-full max-w-[250px] overflow-hidden rounded-xl bg-olive-100">
                    <Image src={getBookCoverUrl(coverId, "L")}
                        alt={`${book.title} book cover`} fill unoptimized
                        sizes="250px" className="object-cover"/>
                </div>

                {/* Book details */}
                <div>
                    <h1 className="text-3xl font-bold text-primary">
                        {book.title}
                    </h1>

                    <div className="mt-2 text-olive-600">
                        {authorsLoading ? ( <p>Loading authors...</p> ) 
                        : authorNames.length > 0 ? (
                            <p>
                                By {authorNames.join(", ")}
                            </p>
                        ) : (
                            <p>Author information unavailable</p>
                        )}
                    </div>

                    <div className="mt-4 space-y-2 text-sm text-olive-600 grid grid-cols-2">
                        {firstEdition?.publish_date && (
                            <p>
                                <span className="font-medium text-primary">Published:</span>{" "}
                                {firstEdition.publish_date}
                            </p>
                        )}

                        {firstEdition?.publishers?.length ? (
                            <p>
                                <span className="font-medium text-primary">Publisher:</span>{" "}
                                {firstEdition.publishers.join(", ")}
                            </p>
                        ) : null}

                        {firstEdition?.number_of_pages && (
                            <p>
                                <span className="font-medium text-primary">Pages:</span>{" "}
                                {firstEdition.number_of_pages}
                            </p>
                        )}
                    </div>

                    {book.subjects && (
                        <p className="mt-2 text-sm text-olive-600">
                            {book.subjects.length} subjects available
                        </p>
                    )}

                    {description && (
                        <div className="mt-6">
                            <h2 className="text-xl font-semibold">
                                Description
                            </h2>

                            <p className="mt-2 leading-7 text-olive-700">
                                {description || "Description is not available for this book."}
                            </p>
                        </div>
                    )}

                    {book.subjects && book.subjects.length > 0 && (
                        <div className="mt-6">
                            <h2 className="text-xl font-semibold">
                                Subjects
                            </h2>

                            <div className="mt-3 flex flex-wrap gap-2">
                                {book.subjects.slice(0, 10).map((subject) => (
                                    <span key={subject}
                                        className="rounded-full bg-olive-100 px-3 py-1 text-sm text-olive-700">
                                        {subject}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Add to Library */}
                    <div className="mt-8 flex flex-wrap gap-3">
                        <div className="w-full max-w-xs">
                            <AddToLibraryButton
                                id={workId}
                                title={book.title}
                                authors={authorNames}
                                coverId={coverId}
                            />  
                        </div>

                        <BookFavoriteButton
                            id={workId}
                            title={book.title}
                            authors={authorNames}
                            coverId={coverId}
                        />
                    </div>
                </div>
                
            </div>
            <BookEditions workId={workId} />
                    <SimilarBooks
                        subjects={book.subjects ?? []}
                        currentBookId={workId}
                    />
        </div>
    );
}