"use client";

import { Flame, Trophy, CalendarDays } from "lucide-react";
import type { ReadingStreakSummary } from "@/features/tracker/utils/readingStreakStorage";

interface ReadingStreakProps {
    streak: ReadingStreakSummary;
}

export default function ReadingStreak({ streak }: ReadingStreakProps) {
    return (
        <section className="rounded-xl border border-olive-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
            <div className="mb-4">
                <h2 className="text-lg font-bold text-primary dark:text-olive-100">
                    Reading Streak
                </h2>
                <p className="mt-1 text-sm text-olive-600 dark:text-olive-300">
                    Keep reading every day to build your streak.
                </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg bg-orange-200 p-4 dark:bg-orange-950/30 flex justify-between">
                    <Flame className="text-orange-500 mt-1" size={24} />
                    <div>    
                        <p className="text-2xl font-bold text-orange-600 dark:text-orange-400 flex justify-end">
                            {streak.currentStreak}
                        </p>
                        <p className="text-sm text-orange-700 dark:text-orange-300">
                            Current Streak
                        </p>
                    </div>
                </div>

                <div className="rounded-lg bg-olive-200 p-4 dark:bg-slate-800 flex justify-between">
                    <Trophy className="mb-2 text-olive-600 dark:text-olive-300 mt-1" size={24}/>
                    <div>
                        <p className="text-2xl font-bold text-primary dark:text-olive-100 flex justify-end">
                            {streak.longestStreak}
                        </p>
                        <p className="text-sm text-olive-700 dark:text-olive-300">
                            Longest Streak
                        </p>
                    </div>
                </div>

                <div className="rounded-lg bg-blue-200 p-4 dark:bg-blue-950/30 flex justify-between">
                    <CalendarDays className="mb-2 text-blue-600 dark:text-blue-400 mt-1" size={24} />
                    <div>
                        <p className="text-2xl font-bold text-blue-700 dark:text-blue-300 flex justify-end">
                            {streak.totalReadingDays}
                        </p>
                        <p className="text-sm text-blue-700 dark:text-blue-300">
                            Total Reading Days
                        </p>
                    </div>
                </div>
            </div>

            <p className="mt-2 text-xs text-olive-500 dark:text-slate-400">
                {streak.currentStreak > 0 ? "Great work! Keep your reading streak alive."
                    : "Start reading and update your progress to begin a streak."}
            </p>
        </section>
    );
}