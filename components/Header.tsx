"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, BookOpen, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Header() {
    const router = useRouter();
    const [search, setSearch] = useState("");

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const value = search.trim();
        if (!value) return;
        router.push(`/explore?q=${encodeURIComponent(value)}`);
    };

    return (
        <header className="sticky top-0 z-30 flex min-h-20 items-center justify-between gap-4 border-b border-olive-300 bg-olive-200 px-5 py-3 sm:px-8">

            {/* Welcome Section */}
            <div className="min-w-0">
                <h1 className="text-lg font-semibold text-olive-700 sm:text-xl">
                    Your Reading Space
                </h1>

                <p className="mt-1 hidden text-xs text-olive-500 sm:block">
                    Discover your next favourite book.
                </p>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3">

                {/* Search Bar */}
                <form onSubmit={handleSearch}
                    className="flex w-full max-w-sm items-center rounded-xl border border-olive-300 bg-white px-3 py-2 transition focus-within:border-olive-500 focus-within:ring-2 focus-within:ring-olive-500/20">
                    <Search size={20} className="text-olive-500"/>

                    <input type="search" value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search books..."
                        aria-label="Search books"
                        className="w-full min-w-0 px-2 text-sm text-olive-700 outline-none placeholder:text-olive-500"/>

                    <button type="submit" aria-label="Submit book search"
                        className="rounded-md p-1 text-olive-500 transition hover:bg-olive-100 hover:text-olive-700">
                        <ArrowRight size={17} />
                    </button>
                </form>

                {/* Explore Books */}
                <Link href="/explore" className="hidden items-center gap-2 rounded-xl bg-olive-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-olive-800 sm:flex">
                    <BookOpen size={17} />
                    Explore
                </Link>
            </div>
        </header>
    );
}