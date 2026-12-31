"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {UserRound, LogOut, Sun, Moon, SlidersHorizontal, X, SunMoon} from "lucide-react";
import { getAuthenticatedUser } from "@/api/auth";
import { logoutUser } from "@/features/auth/utils/logout";
import type { AuthUser } from "@/features/auth/types/authType";
import { createPortal } from "react-dom";
type Theme = "light" | "dark";

export default function Header() {
    const router = useRouter();
    const [user, setUser] = useState<AuthUser | null>(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
    const [theme, setTheme] = useState<Theme>("light");
    const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(null);

    useEffect(() => {
        setPortalContainer(document.body);
    }, []);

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

    const isDark = theme === "dark";

    return (
        <>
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
                        <div className="absolute right-0 z-50 mt-2 w-52 overflow-hidden rounded-lg border border-olive-200 bg-white py-1 shadow-lg dark:border-slate-700 dark:bg-slate-800">
                            {/* User Name */}
                            <div className="border-b border-olive-100 px-4 py-3 dark:border-slate-700">
                                <p className="text-sm font-semibold text-slate-800 dark:text-white">
                                    {user?.name || "User"}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {user?.email}
                                </p>
                            </div>

                            {/* Preferences */}
                            <button type="button" onClick={() => {
                                    setIsDropdownOpen(false);
                                    setIsPreferencesOpen(true);
                                }} className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left text-sm font-medium text-slate-700 transition hover:bg-olive-50 dark:text-slate-300 dark:hover:bg-slate-700">
                                <SlidersHorizontal size={17} />
                                Preferences
                            </button>

                            {/* Logout */}
                            <div className="border-t border-olive-100 dark:border-slate-700">
                                <button type="button" onClick={handleLogout}
                                    className="mt-1 flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left text-sm text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950">
                                    <LogOut size={17} />
                                    Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </header>

            {/* Preferences Sidebar */}
            {isPreferencesOpen && portalContainer &&
                createPortal(
                    <div className="fixed inset-0 z-[99999]">

                        {/* Background Overlay */}
                        <button type="button" aria-label="Close preferences"
                            onClick={() => setIsPreferencesOpen(false)}
                            className="absolute inset-0 h-full w-full cursor-default bg-black/40 backdrop-blur-[1px]"/>

                        {/* Right Side Preferences Panel */}
                        <div className="absolute right-0 top-0 flex h-full w-full max-w-[320px] flex-col border-l border-olive-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">

                            {/* Drawer Header */}
                            <div className="flex items-center justify-between border-b border-olive-200 px-5 py-5 dark:border-slate-700">
                                <div>
                                    <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
                                        Preferences
                                    </h2>
                                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                        Customize your reading experience.
                                    </p>
                                </div>

                                <button type="button" aria-label="Close preferences"
                                    onClick={() => setIsPreferencesOpen(false)}
                                    className="cursor-pointer rounded-md p-2 text-slate-500 transition hover:bg-olive-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white">
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Preferences Content */}
                            <div className="flex-1 space-y-7 p-5">
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2">
                                        <SunMoon className="h-4 w-4 text-olive-700 dark:text-olive-300" />
                                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white">
                                            Theme
                                        </h3>
                                    </div>

                                    <div className="flex items-center justify-between rounded-lg border border-olive-200 p-4 dark:border-slate-700">
                                        <div className="flex items-center gap-3">
                                            {isDark ? (
                                                <Moon className="h-5 w-5 text-indigo-400" />
                                            ) : (
                                                <Sun className="h-5 w-5 text-amber-500" />
                                            )}

                                            <p className="text-sm font-medium text-slate-800 dark:text-white">
                                                {isDark ? "Dark Mode" : "Light Mode"}
                                            </p>
                                        </div>

                                        <button type="button" aria-checked={isDark}
                                            aria-label="Toggle dark mode"
                                            onClick={handleThemeToggle}
                                            className={`relative h-6 w-11 cursor-pointer rounded-full transition-colors duration-200 ${
                                                isDark ? "bg-olive-700" : "bg-slate-300"
                                            }`}>
                                            <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${
                                                    isDark ? "translate-x-5" : "translate-x-0"
                                                }`}/>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>,
                    portalContainer
                )
            }
        </>
    );
}
