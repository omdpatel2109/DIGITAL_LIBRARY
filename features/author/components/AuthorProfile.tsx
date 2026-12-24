"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Loader from "@/components/Loader";
import ErrorMessage from "@/components/ErrorMessage";
import { useAuthorDetails } from "@/features/author/hooks/useAuthorDetails";
import { useAuthorWorks } from "@/features/author/hooks/useAuthorWorks";
import AuthorInformation from "@/features/author/components/AuthorInformation";
import AuthorWorks, { type SortOption } from "@/features/author/components/AuthorWorks";

const FAVORITE_AUTHORS_KEY = "booknest-favorite-authors";
const BOOKS_PER_PAGE = 5;

interface AuthorProfileProps {
    authorId: string;
}

export default function AuthorProfile({ authorId }: AuthorProfileProps) {
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState<SortOption>("title-asc");
    const [isFavorite, setIsFavorite] = useState(false);
    const [favoriteLoaded, setFavoriteLoaded] = useState(false);

    // Get author details
    const { data: author, isLoading: authorLoading, isError: authorError } = useAuthorDetails(authorId);

    // Calculate pagination offset
    const offset = (page - 1) * BOOKS_PER_PAGE;

    // Get author's books
    const { data: works, isLoading: worksLoading, isError: worksError } = useAuthorWorks(authorId, BOOKS_PER_PAGE, offset);

    // Load favourite author IDs from localStorage
    useEffect(() => {
        try{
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

    // Add or remove author from favourites
    const handleToggleFavorite = () => {
        try{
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

    // Filter and sort author's books
    const filteredWorks = useMemo(() => {
        const entries = works?.entries ?? [];

        const filtered = entries.filter((work) =>
            work.title.toLowerCase().includes(search.trim().toLowerCase())
        );

        return [...filtered].sort((a, b) => {
            switch(sort){
                case "title-desc":
                    return b.title.localeCompare(a.title);
                case "year-newest":
                    return (
                        (b.first_publish_year ?? 0) -
                        (a.first_publish_year ?? 0)
                    );

                case "year-oldest":
                    return (
                        (a.first_publish_year ?? Infinity) -
                        (b.first_publish_year ?? Infinity)
                    );

                default:
                    return a.title.localeCompare(b.title);
            }
        });
    }, [works?.entries, search, sort]);

    // Calculate total pages
    const totalPages = Math.ceil((works?.size ?? 0) / BOOKS_PER_PAGE);

    // Loading state
    if(authorLoading){
        return <Loader />;
    }

    // Error state
    if(authorError || !author){
        return (
            <div className="rounded-xl bg-white p-8 text-center dark:bg-slate-900">
                <ErrorMessage message="Failed to load author information." />

                <Link href="/explore" className="mt-4 inline-block text-primary hover:underline">
                    Back to Explore
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-5">
            {/* Back link */}
            <Link href="/explore"
                className="inline-flex items-center gap-2 text-primary hover:underline">
                <ArrowLeft size={18} />
                Back to Explore
            </Link>

            {/* Author information */}
            <AuthorInformation
                author={author}
                isFavorite={isFavorite}
                favoriteLoaded={favoriteLoaded}
                onToggleFavorite={handleToggleFavorite}
            />

            {/* Author's books */}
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