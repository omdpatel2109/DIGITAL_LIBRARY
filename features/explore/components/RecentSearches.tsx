"use client";
import { Clock } from "lucide-react";
import type { RecentSearchesProps } from "@/features/explore/types/exploreTypes";

export default function RecentSearches({recentSearches, onSelectSearch, onClearHistory}: RecentSearchesProps){

    if(recentSearches.length === 0){
        return null;
    }

    return (
        <section>
            <div className="mb-2 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-primary">
                    <Clock size={16} />
                    Recent Searches
                </h2>

                <button type="button" onClick={onClearHistory}
                    className="cursor-pointer text-sm text-red-600 hover:underline">
                    Clear history
                </button>
            </div>

            <div className="flex flex-wrap gap-2">
                {recentSearches.map((item) => (

                    <button key={item} type="button" onClick={() => onSelectSearch(item)}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-olive-300 bg-white px-2 py-1 text-sm text-primary hover:bg-olive-100">
                        <Clock size={13} />
                        {item}
                    </button>

                ))}
            </div>
        </section>
    );
}