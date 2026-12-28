"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {UserRound, LogOut, Sun, Moon} from "lucide-react";
import { getAuthenticatedUser } from "@/api/auth";
import { logoutUser } from "@/features/auth/utils/logout";
import type { AuthUser } from "@/features/auth/types/authType";

type Theme = "light" | "dark";

export default function Header() {
    const router = useRouter();
    const [user, setUser] = useState<AuthUser | null>(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [theme, setTheme] = useState<Theme>("light");

    // Load saved theme
    useEffect(() => {
        const savedTheme = localStorage.getItem("booknest-theme");
        const currentTheme: Theme = savedTheme === "dark" ? "dark" : "light";
        setTheme(currentTheme);
        document.documentElement.classList.toggle("dark", currentTheme === "dark");
    }, []);

    // Toggle theme
    const handleThemeToggle = () => {
        const newTheme: Theme = theme === "light" ? "dark" : "light";
        setTheme(newTheme);
        localStorage.setItem("booknest-theme", newTheme);
        document.documentElement.classList.toggle("dark", newTheme === "dark");
    };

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
        <header className="sticky top-0 z-30 flex min-h-20 items-center justify-between gap-4 border-b border-olive-300 bg-olive-200 px-5 py-3 transition-colors dark:border-slate-700 dark:bg-slate-900 sm:px-8">

            {/* Welcome Section */}
            <div>
                <h1 className="text-xl font-semibold text-slate-800 dark:text-white">
                    Your Reading Space
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                    Discover your next favourite book.
                </p>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3">

                {/* Theme Toggle */}
                <button type="button" onClick={handleThemeToggle}
                    aria-label={ theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
                    title={ theme === "light" ? "Dark Mode" : "Light Mode"}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-olive-400 bg-white text-olive-700 transition hover:bg-olive-50 dark:border-slate-600 dark:bg-slate-800 dark:text-yellow-300 dark:hover:bg-slate-700 cursor-pointer">
                    {theme === "light" ? ( <Moon size={20} /> ) : ( <Sun size={20} /> )}
                </button>

                {/* Profile Dropdown */}
                <div className="relative">
                    <button type="button" onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        aria-label="Open profile menu"
                        className="flex cursor-pointer items-center gap-2 rounded-full border border-olive-400 bg-white p-0.5 transition hover:bg-olive-50 dark:border-slate-600 dark:bg-slate-800 dark:hover:bg-slate-700">
                        {user?.image ? (
                            <img src={user.image} alt={user.name || "User profile"}
                                className="h-9 w-9 rounded-full object-cover"/>
                        ) : (
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-olive-100 text-olive-700 dark:bg-slate-700 dark:text-olive-200">
                                <UserRound size={20} />
                            </div>
                        )}
                    </button>

                    {/* Dropdown Menu */}
                    {isDropdownOpen && (
                        <div className="absolute right-0 mt-2 w-52 rounded-lg border border-olive-200 bg-white p-2 shadow-lg dark:border-slate-700 dark:bg-slate-800">

                            {/* User Name */}
                            <div className="border-b border-olive-100 px-2 py-1 dark:border-slate-700">
                                <p className="text-sm font-semibold text-slate-800 dark:text-white">
                                    {user?.name || "User"}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {user?.email}
                                </p>
                            </div>

                            {/* Logout */}
                            <button type="button" onClick={handleLogout}
                                className="mt-1 flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950">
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