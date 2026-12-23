"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, UserRound, LogOut, ChevronDown } from "lucide-react";
import { getAuthenticatedUser } from "@/api/auth";
import { logoutUser } from "@/features/auth/utils/logout";
import type { AuthUser } from "@/features/auth/types/authType";

export default function Header() {
    const router = useRouter();
    const [user, setUser] = useState<AuthUser | null>(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    // Get logged-in user details
    useEffect(() => {
        async function fetchUser() {
            try{
                const userData = await getAuthenticatedUser();
                setUser(userData);
            }catch(error){
                console.error("Failed to fetch user details:", error);
            }
        }

        fetchUser();
    }, []);

    // Logout user
    const handleLogout = () => {
        logoutUser();
        router.replace("/login");
        router.refresh();
    };

    return (
        <header className="sticky top-0 z-30 flex min-h-20 items-center justify-between gap-4 border-b border-olive-300 bg-olive-200 px-5 py-3 sm:px-8">

            {/* Welcome Section */}
            <div>
                <h1 className="text-xl font-semibold text-slate-800">
                    Your Reading Space
                </h1>
                <p className="text-sm text-slate-600">
                    Discover your next favourite book.
                </p>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-4">

                {/* Explore Button */}
                {/* <Link href="/explore" className="flex items-center gap-2 rounded-lg bg-olive-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-olive-800">
                    <Search size={18} />
                    <span className="hidden sm:inline">Explore Books</span>
                </Link> */}

                {/* Profile Dropdown */}
                <div className="relative">
                    <button type="button" onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex items-center gap-2 rounded-full border border-olive-400 bg-white p-0.5 transition hover:bg-olive-50 cursor-pointer">
                        {/* API Profile Image */}
                        {user?.image ? (
                            <img src={user.image} alt={user.name || "User profile"}
                                className="h-9 w-9 rounded-full object-cover"/>
                        ) : (
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-olive-100 text-olive-700">
                                <UserRound size={20} />
                            </div>
                        )}
                    </button>

                    {/* Dropdown Menu */}
                    {isDropdownOpen && (
                        <div className="absolute right-0 mt-2 w-52 rounded-lg border border-olive-200 bg-white p-2 shadow-lg">

                            {/* User Name */}
                            <div className="border-b border-olive-100 px-2 py-1">
                                <p className="text-sm font-semibold text-slate-800">
                                    {user?.name || "User"}
                                </p>
                                <p className=" text-xs text-slate-500">
                                    {user?.email}
                                </p>
                            </div>

                            {/* Logout */}
                            <button type="button" onClick={handleLogout}
                                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 transition hover:bg-red-50 cursor-pointer mt-1">
                                <LogOut size={17} />
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}