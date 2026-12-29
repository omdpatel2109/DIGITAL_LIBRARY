"use client";
import { useEffect, useMemo, useState } from "react";
import { useQueries } from "@tanstack/react-query";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Loader from "@/components/Loader";
import ErrorMessage from "@/components/ErrorMessage";
import { useAuthorDetails } from "@/features/author/hooks/useAuthorDetails";
import { useAuthorWorks } from "@/features/author/hooks/useAuthorWorks";
import AuthorInformation from "@/features/author/components/AuthorInformation";
import AuthorWorks, { type SortOption } from "@/features/author/components/AuthorWorks";
import { getBookRatings, getBookEditions } from "@/api/bookApi";

const FAVORITE_AUTHORS_KEY = "booknest-favorite-authors";
const BOOKS_PER_PAGE = 10;

interface AuthorProfileProps {
    authorId: string;
}

function getWorkId(key: string): string {
    return key.split("/").filter(Boolean).pop() ?? key;
}

function getPublicationYear(dates: (string | undefined)[]): number | undefined {
    const years = dates.map((date) => {
            const match = date?.match(/\b(1[0-9]{3}|20[0-9]{2})\b/);
            return match ? Number(match[0]) : undefined;
        }).filter((year): year is number => year !== undefined);
    return years.length > 0 ? Math.min(...years) : undefined;
}

export default function AuthorProfile({ authorId }: AuthorProfileProps) {
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState<SortOption>("title-asc");
    const [isFavorite, setIsFavorite] = useState(false);
    const [favoriteLoaded, setFavoriteLoaded] = useState(false);

    const { data: author, isLoading: authorLoading, isError: authorError } = useAuthorDetails(authorId);
    const offset = (page - 1) * BOOKS_PER_PAGE;
    const {data: works, isLoading: worksLoading, isError: worksError} = useAuthorWorks(authorId, BOOKS_PER_PAGE, offset);
    const authorEntries = works?.entries ?? [];

    // Fetch ratings for the currently displayed books
    const ratingQueries = useQueries({
        queries: authorEntries.map((work) => {
            const workId = getWorkId(work.key);

            return {
                queryKey: ["bookRatings", workId],
                queryFn: () => getBookRatings(workId),
                enabled: Boolean(workId),
                staleTime: 5 * 60 * 1000,
                retry: false,
            };
        }),
    });

    useEffect(() => {
    ratingQueries.forEach((query, index) => {
        console.log("Book:", authorEntries[index]?.title);
        console.log("Rating data:", query.data);
        console.log("Rating error:", query.error);
        console.log("Loading:", query.isLoading);
    });
}, [ratingQueries, authorEntries]);

    // Fetch editions only when the author works response has no publication year
    const editionQueries = useQueries({
        queries: authorEntries.map((work) => {
            const workId = getWorkId(work.key);

            return {
                queryKey: ["bookEditions", workId],
                queryFn: () => getBookEditions(workId),
                enabled: Boolean(workId) && work.first_publish_year == null || work.cover_id == null,
                staleTime: 5 * 60 * 1000,
                retry: false,
            };
        }),
    });

    // Combine author works with their ratings and publication years
    const worksWithDetails = useMemo(() => {
        return authorEntries.map((work, index) => {
            const ratingData = ratingQueries[index]?.data?.summary;
            const editionData = editionQueries[index]?.data;
            const editionYear = getPublicationYear(
                editionData?.entries.map((edition) => edition.publish_date) ?? []
            );

            // Get the first available cover from the editions
            const editionCoverId = editionData?.entries.find((edition) => edition.covers?.length)?.covers?.[0];

            return {...work, cover_id: work.cover_id ?? editionCoverId,
                rating: ratingData?.average ?? work.rating,
                ratingsCount: ratingData?.count ?? work.ratingsCount,
                first_publish_year: work.first_publish_year ?? editionYear,
            };
        });
    }, [authorEntries, ratingQueries, editionQueries]);

    // Load favorite author IDs from localStorage
    useEffect(() => {
        try {
            const storedAuthors = localStorage.getItem(FAVORITE_AUTHORS_KEY);
            const favoriteIds: string[] = storedAuthors ? JSON.parse(storedAuthors) : [];
            setIsFavorite(favoriteIds.includes(authorId));
        }catch(error){
            console.error("Failed to load favorite authors:", error);
            setIsFavorite(false);
        }finally{
            setFavoriteLoaded(true);
        }
    }, [authorId]);

    // Add or remove author from favorites
    const handleToggleFavorite = () => {
        try {
            const storedAuthors = localStorage.getItem(FAVORITE_AUTHORS_KEY);
            const favoriteIds: string[] = storedAuthors ? JSON.parse(storedAuthors) : [];
            const updatedIds = isFavorite ? favoriteIds.filter((id) => id !== authorId)
                : [...new Set([...favoriteIds, authorId])];

            localStorage.setItem(FAVORITE_AUTHORS_KEY, JSON.stringify(updatedIds));
            setIsFavorite(!isFavorite);
        }catch(error){
            console.error("Failed to update favorite authors:", error);
        }
    };

    // Filter and sort author's books.
    const filteredWorks = useMemo(() => {
        const filtered = worksWithDetails.filter((work) =>
            work.title.toLowerCase().includes(search.trim().toLowerCase())
        );

        return [...filtered].sort((a, b) => {
            switch(sort){
                case "title-desc":
                    return b.title.localeCompare(a.title);
                case "year-newest":
                    return ((b.first_publish_year ?? 0) - (a.first_publish_year ?? 0));
                case "year-oldest":
                    return ((a.first_publish_year ?? Infinity) - (b.first_publish_year ?? Infinity));
                default:
                    return a.title.localeCompare(b.title);
            }
        });
    }, [worksWithDetails, search, sort]);

    const totalPages = Math.ceil((works?.size ?? 0) / BOOKS_PER_PAGE);
    if(authorLoading){
        return <Loader />;
    }
    if (authorError || !author) {
        return (
            <div className="rounded-xl bg-white p-8 text-center dark:bg-slate-900">
                <ErrorMessage message="Failed to load author information." />
                <Link href="/explore" className="mt-4 inline-block text-primary hover:underline dark:text-white">
                    Back to Explore
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-5">
            <Link href="/explore" className="inline-flex items-center gap-2 text-primary hover:underline dark:text-white">
                <ArrowLeft size={18} />
                Back to Explore
            </Link>

            <AuthorInformation
                author={author}
                isFavorite={isFavorite}
                favoriteLoaded={favoriteLoaded}
                onToggleFavorite={handleToggleFavorite}
            />

            <AuthorWorks
                authorName={author.name}
                totalWorks={works?.size ?? 0}
                works={filteredWorks}
                isLoading={worksLoading}
                isError={worksError}
                search={search}
                onSearchChange={(value) => {
                    setSearch(value);
                    setPage(1);
                }}
                sort={sort}
                onSortChange={(value) => {
                    setSort(value);
                    setPage(1);
                }}
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
            />
        </div>
    );
}