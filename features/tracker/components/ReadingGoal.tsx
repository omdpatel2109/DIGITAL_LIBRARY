"use client";

import { useState } from "react";
import { useReadingGoal } from "@/features/tracker/hooks/useReadingGoal";

interface ReadingGoalProps {
    completedBooks: number;
}

export default function ReadingGoal({
    completedBooks,
}: ReadingGoalProps) {
    const { goal, isLoading, updateGoal } = useReadingGoal();

    const [target, setTarget] = useState("");

    const targetBooks = goal?.targetBooks ?? 0;

    const percentage = targetBooks > 0
        ? Math.min(100, Math.round((completedBooks / targetBooks) * 100))
        : 0;

    const remainingBooks = Math.max(0, targetBooks - completedBooks);

    const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const value = Number(target);

        if (!Number.isInteger(value) || value <= 0) {
            return;
        }

        updateGoal(value);
        setTarget("");
    };

    if (isLoading) {
        return null;
    }

    return (
        <section className="rounded-xl border border-olive-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <h2 className="text-xl font-semibold text-olive-800 dark:text-white">
                Annual Reading Goal
            </h2>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Your reading target for {new Date().getFullYear()}.
            </p>

            <form onSubmit={handleSave} className="mt-4 flex flex-wrap gap-2">
                <input
                    type="number"
                    min="1"
                    step="1"
                    value={target}
                    onChange={(event) => setTarget(event.target.value)}
                    placeholder="Enter number of books"
                    className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-olive-600 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                />

                <button
                    type="submit"
                    disabled={!target || Number(target) <= 0}
                    className="rounded-lg bg-olive-700 px-4 py-2 text-sm font-medium text-white hover:bg-olive-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {goal ? "Update Goal" : "Set Goal"}
                </button>
            </form>

            {goal && (
                <div className="mt-6">
                    <div className="flex justify-between text-sm">
                        <span className="font-medium text-olive-800 dark:text-white">
                            {completedBooks} of {targetBooks} books completed
                        </span>

                        <span className="font-semibold text-olive-700 dark:text-olive-300">
                            {percentage}%
                        </span>
                    </div>

                    <div className="mt-2 h-3 overflow-hidden rounded-full bg-olive-100 dark:bg-slate-700">
                        <div
                            className="h-full rounded-full bg-olive-700 transition-all"
                            style={{ width: `${percentage}%` }}
                        />
                    </div>

                    <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                        {remainingBooks > 0
                            ? `${remainingBooks} more books to reach your goal.`
                            : "Congratulations! You've reached your reading goal."}
                    </p>
                </div>
            )}
        </section>
    );
}