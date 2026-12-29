"use client";
import { useEffect, useState } from "react";
import { getLibraryBooks } from "@/features/library/utils/libraryStorage";
import { getReadingProgress, getReadingGoal } from "@/features/tracker/utils/trackerStorage";
import { calculateAnalytics, type AnalyticsData } from "@/features/analytics/utils/analyticsUtils";

const emptyAnalytics: AnalyticsData = calculateAnalytics([], [], null);


export function useReadingAnalytics() {
    const [analytics, setAnalytics] = useState<AnalyticsData>(emptyAnalytics);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadAnalytics = () => {
            const books = getLibraryBooks();
            const progress = getReadingProgress();
            const goal = getReadingGoal();

            setAnalytics(calculateAnalytics(books, progress, goal));
            setIsLoading(false);
        };

        loadAnalytics();

        // Update analytics when app data changes so can use as the pop up success message
        window.addEventListener("booknest-data-updated", loadAnalytics);
        window.addEventListener("storage", loadAnalytics);

        return () => {
            window.removeEventListener("booknest-data-updated", loadAnalytics);
            window.removeEventListener("storage", loadAnalytics);
        };
    }, []);

    return { analytics, isLoading };
}
