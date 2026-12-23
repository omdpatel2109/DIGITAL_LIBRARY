"use client";
import BookCard from "@/features/books/components/BookCard";
import Loader from "@/components/Loader";
import ErrorMessage from "@/components/ErrorMessage";
import type { ExploreBooksProps } from "@/features/explore/types/exploreTypes";

export default function ExploreBooks({data, isLoading, isFetching, isError, errorMessage, search, viewMode, page, totalPages, setPage }: ExploreBooksProps) {

    if(!search && !data && !isLoading){
        return null;
    }

    return (
        <section>
            {/* Results Heading */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-semibold text-primary-hover">
                    {search ? `Results for "${search}"` : "Filtered Books"}
                </h2>
                {data && (
                    <p className="text-sm text-olive-600">
                        {data.numFound.toLocaleString()} books found
                    </p>
                )}
            </div>

            {/* Loading */}
            {isLoading && (
                <div className="flex justify-center py-12">
                    <Loader />
                </div>
            )}

            {/* Fetching */}
            {isFetching && !isLoading && (
                <p className="mb-3 text-sm text-olive-600">
                    Updating results...
                </p>
            )}
            

            {/* Error */}
            {isError && (
                <ErrorMessage message={errorMessage} />
            )}

            {/* No Results */}
            {!isLoading && !isError && data?.docs.length === 0 && (
                <p className="py-10 text-center text-olive-600">
                    No books found. Try another search.
                </p>
            )}

            {/* Book Cards */}
            {!isLoading && !isError && data?.docs && data.docs.length > 0 && (
                <>
                    <div className={ viewMode === "grid" ? "grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5" : "flex flex-col gap-4" }>
                        {data.docs.map((book) => {
                            const workId = book.key.split("/").pop() ?? "";
                            return (
                                <BookCard
                                    key={book.key}
                                    id={workId}
                                    title={book.title}
                                    authors={book.author_name}
                                    coverId={book.cover_i}
                                    year={book.first_publish_year}
                                    rating={book.ratings_average}
                                    ratingsCount={book.ratings_count}
                                    viewMode={viewMode}
                                />
                            );

                        })}

                    </div>
                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="mt-8 flex items-center justify-center gap-4">
                            <button type="button" disabled={page === 1 || isFetching}
                                onClick={() => setPage(page - 1)}
                                className="cursor-pointer rounded-lg border border-olive-300 px-4 py-2 text-sm text-primary hover:bg-olive-100 disabled:opacity-50">
                                Previous
                            </button>

                            <span className="text-sm text-primary">
                                Page {page} of {totalPages}
                            </span>

                            <button type="button" disabled={page >= totalPages || isFetching}
                                onClick={() => setPage(page + 1)}
                                className="cursor-pointer rounded-lg border border-olive-300 px-4 py-2 text-sm text-primary hover:bg-olive-100 disabled:opacity-50">
                                Next
                            </button>
                        </div>
                    )}
                </>
            )}
        </section>
    );
}