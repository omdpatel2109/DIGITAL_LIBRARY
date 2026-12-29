"use client";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { useEffect } from "react";
import Loader from "@/components/Loader";
import AddToLibraryButton from "@/features/library/components/AddToLibraryButton";
import BookFavoriteButton from "@/features/books/components/BookFavoriteButton";
import BookEditions from "@/features/books/components/BookEditions";
import SimilarBooks from "@/features/books/components/SimilarBooks";
import { useBookDetails } from "@/features/books/hooks/useBookDetails";
import { useBookAuthors } from "@/features/books/hooks/useBookAuthors";
import { useBookEditions } from "@/features/books/hooks/useBookEditions";
import { getBookCoverUrl } from "@/features/books/utils/bookUtils";
import { addRecentlyViewedBook } from "@/features/home/utils/recentlyViewedStorage";
import ErrorMessage from "@/components/ErrorMessage";
import { useBookRatings } from "@/features/books/hooks/useBookRatings";

export default function BookDetails() {
    const params = useParams<{ id: string }>();
    const workId = params.id;
    const { data: book, isLoading, isError } = useBookDetails(workId);

    const { authors, authorNames, isLoading: authorsLoading} = useBookAuthors(book?.authors ?? []);
    const { data: editions } = useBookEditions(workId);

    const firstEdition = editions?.entries?.[0];
    const description = typeof book?.description === "string" ? book.description 
        : book?.description?.value;

    const coverId = book?.covers?.[0];
    const authorNamesKey = JSON.stringify(authorNames);

    const { data: ratings } = useBookRatings(workId);

    const rating = ratings?.summary?.average;
    const ratingsCount = ratings?.summary?.count;

    const publicationYear = firstEdition?.publish_date
        ? Number(firstEdition.publish_date.match(/\d{4}/)?.[0]) //where match with the any 4 digit return it
        : undefined;

    // Saved to recently viewed book after author information has loaded
    useEffect(() => {
        if(!book?.title || !workId || authorsLoading){
            return;
        }
        addRecentlyViewedBook({id: workId, title: book.title, authors: authorNames,
            coverId, firstPublishYear: publicationYear,
            rating: rating ?? undefined, ratingsCount: ratingsCount ?? undefined
        });
    }, [ workId, book?.title, authorsLoading, coverId, publicationYear, rating, ratingsCount ]);

    if(isLoading){
        return <Loader />;
    }

    if(isError || !book){
        return (
            <div>
                <ErrorMessage message={"Failed to load book details."} />
                <Link href="/home" className="mt-4 inline-block text-primary dark:text-white">
                    Back to Home
                </Link>
            </div>
        );
    }
    //Converting language codes into language names 
    const languageNames = firstEdition?.languages?.map((language) => {
            const code = language.key.split("/").pop() ?? ""; // /languages/eng covert to eng
            const commonLanguages: Record<string, string> = {
                eng: "English",
                hin: "Hindi",
                guj: "Gujarati",
                fre: "French",
                spa: "Spanish",
                ger: "German",
            };

            return commonLanguages[code] ?? code.toUpperCase();
        }).filter(Boolean);

    const publicationDate = firstEdition?.publish_date;
    const publishers = firstEdition?.publishers;
    const pageCount = firstEdition?.number_of_pages;
    const isbn = firstEdition?.isbn_13?.[0] ?? firstEdition?.isbn_10?.[0];
    //OCAID - It is the Internet Archive identifier associated with an edition
    //encodeURIComponent - It safely encodes a value so it can be used inside a URL
    const archiveUrl = firstEdition?.ocaid 
        ? `https://archive.org/details/${encodeURIComponent(firstEdition.ocaid)}`
        : null;

    return (
        <div>
            {/* Back button */}
            <Link href="/home" className="mb-2 inline-flex items-center gap-2 text-primary hover:underline dark:text-white">
                <ArrowLeft size={18} />
                Back to Home
            </Link>

            {/* Book information */}
            <div className="grid gap-8 md:grid-cols-[250px_1fr] rounded-xl border border-olive-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">

                {/* Book cover */}
                <div className="relative aspect-[2/3] w-full max-w-[250px] overflow-hidden rounded-xl bg-olive-100 dark:bg-slate-800">
                    <Image src={getBookCoverUrl(coverId, "L")} alt={`${book.title} book cover`}
                        fill unoptimized sizes="250px" className="object-cover"/>
                </div>

                {/* Book details */}
                <div>
                    <h1 className="text-3xl font-bold text-primarydark:text-olive-300">
                        {book.title}
                    </h1>

                    {/* Authors */}
                    <div className="mt-2 text-olive-600 dark:text-olive-300">
                        {authorsLoading ? (
                            <p>Loading authors...</p>
                        ) : authors.length > 0 ? (
                            <p>
                                By{" "}
                                {authors.map((author, index) => (
                                    <span key={author.id}>
                                        <Link href={`/authors/${author.id}`} className="font-medium text-primary hover:underline dark:text-olive-300">
                                            {author.name}
                                        </Link>
                                        {index < authors.length - 1 && ", "}
                                    </span>
                                ))}
                            </p>
                        ) : (
                            <p>Author information unavailable</p>
                        )}
                    </div>

                    {/* Publication information */}
                    <div className="mt-5 grid grid-cols-1 gap-3 text-sm text-olive-600 dark:text-olive-300 sm:grid-cols-2">
                        <p>
                            <span className="font-medium text-primary dark:text-olive-300"> Published: </span>{" "}
                            {publicationDate ?? "Not available"}
                        </p>
                        <p>
                            <span className="font-medium text-primary dark:text-olive-300"> Publisher: </span>{" "}
                            {publishers?.length ? publishers.join(", ") : "Not available"}
                        </p>
                        <p>
                            <span className="font-medium text-primary dark:text-olive-300"> Pages: </span>{" "}
                            {pageCount ?? "Not available"}
                        </p>
                        <p>
                            <span className="font-medium text-primary dark:text-olive-300"> Language: </span>{" "}
                            {languageNames?.length ? languageNames.join(", ") : "Not available"}
                        </p>
                        <p>
                            <span className="font-medium text-primary dark:text-olive-300"> Format: </span>{" "}
                            {firstEdition?.physical_format ?? "Not available"}
                        </p>
                        <p>
                            <span className="font-medium text-primary dark:text-olive-300"> ISBN: </span>{" "}
                            {isbn ?? "Not available"}
                        </p>
                    </div>

                    {/* Subjects count */}
                    <p className="mt-4 text-sm text-olive-600 dark:text-olive-300">
                        {book.subjects?.length ? `${book.subjects.length} subjects available`
                            : "No subject information available"}
                    </p>

                    {/* Description */}
                    <div className="mt-6">
                        <h2 className="text-xl font-semibold text-primary dark:text-olive-300">
                            Description
                        </h2>
                        <p className="mt-2 leading-7 text-olive-700 dark:text-olive-300">
                            {description?.trim() ? description : "Description is not available for this book."}
                        </p>
                    </div>

                    {/* Subjects */}
                    {book.subjects?.length ? (
                        <div className="mt-6">
                            <h2 className="text-xl font-semibold text-primary dark:text-olive-300">
                                Subjects
                            </h2>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {book.subjects.slice(0, 10).map((subject) => (
                                    <span key={subject} className="rounded-full bg-olive-100 px-3 py-1 text-sm text-olive-700 dark:bg-slate-800 dark:text-olive-300">
                                        {subject}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ) : null}

                    {/* External read / borrow link */}
                    {archiveUrl && (
                        <div className="mt-6">
                            <a href={archiveUrl} target="_blank" 
                                className="inline-flex items-center gap-2 rounded-lg border border-olive-300 px-4 py-2 text-sm font-medium text-primary transition hover:bg-olive-100 dark:border-slate-600 dark:hover:bg-slate-800">
                                View on Internet Archive
                                <ExternalLink size={16} />
                            </a>
                        </div>
                    )}

                    {/* Library actions */}
                    <div className="mt-8 flex flex-wrap gap-3">
                        <AddToLibraryButton
                            id={workId}
                            title={book.title}
                            authors={authorNames}
                            coverId={coverId}
                            firstPublishYear={publicationYear}
                            rating={rating ?? undefined}
                            ratingsCount={ratingsCount ?? undefined}
                        />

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