"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {Home, Search, Library, BookOpenCheck, ChartBar, PanelLeftClose, PanelLeftOpen,BookOpen} from "lucide-react";
import { useState } from "react";

const SIDEBAR_ITEMS = [
    { href: "/home", title: "Home", icon: Home, section: "DISCOVER" },
    { href: "/explore", title: "Explore Books", icon: Search, section: "DISCOVER" },
    { href: "/mylibrary", title: "My Library", icon: Library, section: "MY READING" },
    { href: "/tracker", title: "Reading Tracker", icon: BookOpenCheck, section: "MY READING" },
    { href: "/analytics", title: "Reading Analytics", icon: ChartBar, section: "MY READING" },
];

export default function SideBar() {
    const pathName = usePathname();
    const [isExpanded, setIsExpanded] = useState(true);

    return (
        <div className={`sticky top-0 flex h-screen shrink-0 flex-col border-r border-olive-300 bg-olive-200 transition-all duration-300 ${isExpanded ? "w-64" : "w-20"}`}>
            {/* Logo Section */}
            <div className={`flex min-h-20 items-center border-b border-olive-300 ${
                isExpanded ? "justify-between px-5" : "flex-row justify-center gap-2 py-3"}`}>
                <Link href="/home" className="flex items-center gap-2.5"
                    title="BookNest Home">
                    <BookOpen className="h-7 w-7 shrink-0 text-olive-700" />
                    {isExpanded && (
                        <span className="text-2xl font-bold text-olive-700">
                            <span className="text-olive-500">Book</span>Nest
                        </span>
                    )}
                </Link>

                {/* Collapse Button */}
                <button type="button" onClick={() => setIsExpanded((previous) => !previous)}
                    title={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
                    aria-label={
                        isExpanded ? "Collapse sidebar" : "Expand sidebar"
                    }
                    className="rounded-lg p-1 text-olive-500 transition hover:bg-olive-300 hover:text-olive-600 absolute -right-4"
                >
                    {isExpanded ? (<PanelLeftClose className="h-6 w-6 cursor-pointer" />
                    ) : (<PanelLeftOpen className="h-6 w-6" />)}
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-6">
                {["DISCOVER", "MY READING"].map((section) => {
                    const sectionItems = SIDEBAR_ITEMS.filter(
                        (item) => item.section === section
                    );

                    return (
                        <div key={section} className="space-y-2">

                            {/* Section Heading */}
                            {isExpanded && (
                                <p className="px-3 pb-1 text-sm font-semibold  text-olive-700">
                                    {section}
                                </p>
                            )}

                            {/* Navigation Items */}
                            {sectionItems.map((item) => {
                                const Icon = item.icon;
                                const isActive =
                                    pathName === item.href ||
                                    (item.href !== "/" &&
                                        pathName.startsWith(`${item.href}/`));

                                return (
                                    <Link key={item.href} href={item.href}
                                        title={!isExpanded ? item.title : undefined}
                                        aria-current={isActive ? "page" : undefined}
                                        className={`group relative flex items-center rounded-xl py-3 text-sm font-medium transition-all duration-200 ${ isExpanded
                                        ? "gap-3 px-3" : "justify-center px-0"} 
                                        ${isActive ? "bg-olive-500/30 text-olive-700"
                                            : "text-olive-700/80 hover:bg-olive-300 hover:text-olive-700"
                                        }`}>
                                        {/* Active Indicator */}
                                        {isActive && (
                                            <span className="absolute left-0 h-6 w-1 rounded-r-full bg-olive-700" />
                                        )}

                                        <Icon size={20}
                                            className={`shrink-0 ${ isActive
                                            ? "text-olive-700" : "text-olive-500 group-hover:text-olive-700"
                                            }`}
                                        />

                                        {isExpanded && (
                                            <span>{item.title}</span>
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                    );
                })}
            </nav>
        </div>
    );
}