"use client";
import { useBookEditions } from "@/features/books/hooks/useBookEditions";
import Loader from "@/components/Loader";
import ErrorMessage from "@/components/ErrorMessage";

interface BookEditionsProps {
    workId: string;
}

const languageNames: Record<string, string> = {
    eng: "English",
    hin: "Hindi",
    guj: "Gujarati",
    fre: "French",
    spa: "Spanish",
    ger: "German",
};

export default function BookEditions({ workId }: BookEditionsProps) {
    const { data, isLoading, isError } = useBookEditions(workId);
    if (isLoading) return <Loader />;

    if(isError){
        return <ErrorMessage message="Unable to load editions." />;
    }

    if(!data?.entries?.length){
        return (
            <section className="mt-8">
                <h2 className="text-xl font-semibold text-primary">
                    Editions
                </h2>
                <p className="mt-3 text-sm text-olive-600 dark:text-olive-300">
                    No edition information available.
                </p>
            </section>
        );
    }

    return (
        <section className="mt-8">
            <h2 className="text-xl font-semibold text-primary dark:text-white">
                Editions ({data.size})
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {data.entries.slice(0, 6).map((edition) => {
                    const languages = edition.languages?.map((language) => {
                        const code = language.key.split("/").pop() ?? "";
                        return (
                            languageNames[code] ?? code.toUpperCase()
                        );
                    });

                    return (
                        <div key={edition.key} className="rounded-xl border border-olive-300 p-4 dark:border-slate-700 dark:bg-slate-900">
                            <h3 className="font-semibold text-primary dark:text-white">
                                {edition.title || "Untitled edition"}
                            </h3>
                            <div className="mt-3 space-y-2 text-sm text-olive-600 dark:text-olive-300">
                                <p>
                                    <span className="font-medium text-primary dark:text-white">
                                        Publisher:
                                    </span>{" "}
                                    {edition.publishers?.length ? edition.publishers.join(", ")
                                        : "Not available"}
                                </p>
                                <p>
                                    <span className="font-medium text-primary dark:text-white">
                                        Published:
                                    </span>{" "}
                                    {edition.publish_date ?? "Not available"}
                                </p>
                                <p>
                                    <span className="font-medium text-primary dark:text-white">
                                        Pages:
                                    </span>{" "}
                                    {edition.number_of_pages ?? "Not available"}
                                </p>
                                <p>
                                    <span className="font-medium text-primary dark:text-white">
                                        Language:
                                    </span>{" "}
                                    {languages?.length
                                        ? languages.join(", ")
                                        : "Not available"}
                                </p>
                                <p>
                                    <span className="font-medium text-primary dark:text-white">
                                        Format:
                                    </span>{" "}
                                    {edition.physical_format ?? "Not available"}
                                </p>
                                {edition.isbn_13?.length ? (
                                    <p>
                                        <span className="font-medium text-primary dark:text-white">
                                            ISBN-13:
                                        </span>{" "}
                                        {edition.isbn_13.join(", ")}
                                    </p>
                                ) : null}
                                {edition.isbn_10?.length ? (
                                    <p>
                                        <span className="font-medium text-primary dark:text-white">
                                            ISBN-10:
                                        </span>{" "}
                                        {edition.isbn_10.join(", ")}
                                    </p>
                                ) : null}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}