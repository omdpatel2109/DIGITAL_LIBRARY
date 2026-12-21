
"use client";

import Loader from "@/components/Loader";
import { useReadingAnalytics } from "@/features/analytics/hooks/useReadingAnalytics";

import LibraryStats from "./LibraryStats";
import ReadingStatusChart from "./ReadingStatusChart";
import MonthlyCompletions from "./MonthlyCompletions";
import GenreChart from "./GenreChart";
import ReadingGoalChart from "./ReadingGoalChart";
import CompletionTrends from "./CompletionTrends";

export default function AnalyticsDashboard() {
    const { analytics, isLoading } = useReadingAnalytics();

    if (isLoading) {
        return <Loader />;
    }

    return (
        <div className="space-y-8">
            {/* Dashboard Heading */}
            <div>
                <h1 className="text-3xl font-bold text-olive-800 dark:text-white">
                    Reading Analytics
                </h1>

                <p className="mt-2 text-gray-500 dark:text-slate-400">
                    Track your reading habits and discover your reading progress.
                </p>
            </div>

            {/* Library Statistics */}
            <LibraryStats
                totalBooks={analytics.totalBooks}
                completedBooks={analytics.completedBooks}
                currentlyReading={analytics.currentlyReading}
                wantToRead={analytics.wantToRead}
            />

            {/* Total Pages Read */}
            <div className="rounded-xl border border-olive-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <p className="text-sm text-gray-500 dark:text-slate-400">
                    Total Pages Read
                </p>

                <h2 className="mt-2 text-3xl font-bold text-olive-800 dark:text-white">
                    {analytics.totalPagesRead.toLocaleString()}
                </h2>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                <ReadingStatusChart
                    data={analytics.statusDistribution}
                />

                <MonthlyCompletions
                    data={analytics.monthlyCompletions}
                />

                <GenreChart
                    data={analytics.genreStats}
                />

                <ReadingGoalChart
                    targetBooks={analytics.goal?.targetBooks ?? 0}
                    completedBooks={
                        analytics.goal
                            ? analytics.goal.targetBooks -
                              analytics.remainingBooks
                            : 0
                    }
                    progress={analytics.goalProgress}
                    remainingBooks={analytics.remainingBooks}
                />

                <div className="xl:col-span-2">
                    <CompletionTrends
                        data={analytics.completionTrends}
                    />
                </div>
            </div>
        </div>
    );
}
