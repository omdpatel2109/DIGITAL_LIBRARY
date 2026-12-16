"use client";
import { useBookEditions } from "@/features/books/hooks/useBookEditions";
import Loader from "@/components/Loader";
import ErrorMessage from "@/components/ErrorMessage";

interface BookEditionsProps {
    workId: string;
}

export default function BookEditions({ workId }: BookEditionsProps) {
    const { data, isLoading, isError } = useBookEditions(workId);

    if (isLoading) return <Loader />;

    if(isError){
        return <ErrorMessage message={"Unable to load editions."}/> 
    }

    if(!data?.entries?.length){
        return <ErrorMessage message={"No edition information available."}/> 
    }

    return (
        <section className="mt-8">
            <h2 className="text-xl font-semibold text-primary">
                Editions ({data.size})
            </h2>

            <div className="mt-2 space-y- grid grid-cols-2 gap-3">
                {data.entries.slice(0, 5).map((edition) => (
                    <div
                        key={edition.key}
                        className="rounded-xl border border-olive-300 p-4"
                    >
                        <h3 className="font-semibold text-primary">
                            {edition.title}
                        </h3>

                        {edition.publishers?.length ? (
                            <p className="mt-2 text-sm text-olive-600">
                                Publisher: {edition.publishers.join(", ")}
                            </p>
                        ) : null}

                        {edition.publish_date && (
                            <p className="mt-1 text-sm text-olive-600">
                                Published: {edition.publish_date}
                            </p>
                        )}

                        {edition.number_of_pages && (
                            <p className="mt-1 text-sm text-olive-600">
                                Pages: {edition.number_of_pages}
                            </p>
                        )}

                        {edition.isbn_13?.length ? (
                            <p className="mt-1 text-sm text-olive-600">
                                ISBN-13: {edition.isbn_13.join(", ")}
                            </p>
                        ) : null}

                        {edition.isbn_10?.length ? (
                            <p className="mt-1 text-sm text-olive-600">
                                ISBN-10: {edition.isbn_10.join(", ")}
                            </p>
                        ) : null}

                        {edition.languages?.length ? (
                            <p className="mt-1 text-sm text-olive-600">
                                Languages: {edition.languages
                                    .map((language) =>
                                        language.key.split("/").pop()
                                    )
                                    .join(", ")}
                            </p>
                        ) : null}

                        {edition.physical_format && (
                            <p className="mt-1 text-sm text-olive-600">
                                Format: {edition.physical_format}
                            </p>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
