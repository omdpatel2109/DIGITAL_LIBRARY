"use client";
import { useRouter } from "next/navigation";
import { Search, BookOpen, ArrowRight } from "lucide-react";
import Link from "next/link";
import { logoutUser } from "@/features/auth/utils/logout";


export default function Header() {
    const router = useRouter();
    const handleLogout = () => {
        logoutUser();

        router.replace("/login");
        router.refresh();
    };

    return (
        <header className="sticky top-0 z-30 flex min-h-20 items-center justify-between gap-4 border-b border-olive-300 bg-olive-200 px-5 py-3 sm:px-8">

            {/* Welcome Section */}
            <div className="min-w-0">
                <h1 className="text-lg font-semibold text-primary sm:text-xl">
                    Your Reading Space
                </h1>

                <p className="mt-1 hidden text-xs text-olive-500 sm:block">
                    Discover your next favourite book.
                </p>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3">

                {/* Explore Books */}
                <Link href="/explore" className="hidden items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover sm:flex">
                    <BookOpen size={17} />
                    Explore
                </Link>

                <button type="button" onClick={handleLogout}
                className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600 cursor-pointer">
                    Logout
                </button>
            </div>
        </header>
    );
}