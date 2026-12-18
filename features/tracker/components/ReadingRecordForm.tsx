"use client";

import { useEffect, useState } from "react";

import type { LibraryBook, ReadingStatus } from "@/features/library/types/libraryType";
import type { ReadingProgress } from "@/features/tracker/types/trackerType";

interface ReadingRecordFormProps {
    book: LibraryBook;
    progress?: ReadingProgress;
    onSave: (progress: ReadingProgress) => void;
    onStatusChange: (bookId: string, status: ReadingStatus) => void;
}

export default function ReadingRecordForm({
    book,
    progress,
    onSave,
    onStatusChange,
}: ReadingRecordFormProps) {
    const [startDate, setStartDate] = useState(progress?.startDate ?? "");
    const [completionDate, setCompletionDate] = useState(
        progress?.completionDate ?? ""
    );
    const [currentPage, setCurrentPage] = useState(
        String(progress?.currentPage ?? 0)
    );
    const [totalPages, setTotalPages] = useState(
        String(progress?.totalPages ?? 0)
    );

    useEffect(() => {
        setStartDate(progress?.startDate ?? "");
        setCompletionDate(progress?.completionDate ?? "");
        setCurrentPage(String(progress?.currentPage ?? 0));
        setTotalPages(String(progress?.totalPages ?? 0));
    }, [progress]);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const current = Number(currentPage);
        const total = Number(totalPages);

        if (
            !Number.isInteger(current) ||
            !Number.isInteger(total) ||
            current < 0 ||
            total < 0 ||
            current > total ||
            !startDate
        ) {
            return;
        }

        onSave({
            bookId: book.id,
            startDate,
            completionDate: book.status === "completed"
                ? completionDate || new Date().toISOString().slice(0, 10)
                : completionDate || undefined,
            currentPage: current,
            totalPages: total,
            updatedAt: new Date().toISOString(),
        });
    };

    const handleStatusChange = (status: ReadingStatus) => {
        onStatusChange(book.id, status);

        if (status === "completed") {
            setCompletionDate(
                progress?.completionDate ?? new Date().toISOString().slice(0, 10)
            );
        } else {
            setCompletionDate("");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <h3 className="font-semibold text-olive-800 dark:text-white">
                Reading Record
            </h3>

            <div>
                <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">
                    Reading Status
                </label>

                <select
                    value={book.status}
                    onChange={(event) =>
                        handleStatusChange(event.target.value as ReadingStatus)
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                >
                    <option value="want-to-read">Want to Read</option>
                    <option value="currently-reading">Currently Reading</option>
                    <option value="completed">Completed</option>
                </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="mb-1 block text-xs text-gray-600 dark:text-gray-400">
                        Start Date
                    </label>

                    <input
                        type="date"
                        value={startDate}
                        onChange={(event) => setStartDate(event.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-2 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                    />
                </div>

                <div>
                    <label className="mb-1 block text-xs text-gray-600 dark:text-gray-400">
                        Completion Date
                    </label>

                    <input
                        type="date"
                        value={completionDate}
                        disabled={book.status !== "completed"}
                        onChange={(event) => setCompletionDate(event.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-2 py-2 text-sm disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="mb-1 block text-xs text-gray-600 dark:text-gray-400">
                        Current Page
                    </label>

                    <input
                        type="number"
                        min="0"
                        max={totalPages || undefined}
                        value={currentPage}
                        onChange={(event) => setCurrentPage(event.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                    />
                </div>

                <div>
                    <label className="mb-1 block text-xs text-gray-600 dark:text-gray-400">
                        Total Pages
                    </label>

                    <input
                        type="number"
                        min="0"
                        value={totalPages}
                        onChange={(event) => setTotalPages(event.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                    />
                </div>
            </div>

            <button
                type="submit"
                className="w-full rounded-lg bg-olive-700 px-4 py-2 text-sm font-medium text-white hover:bg-olive-800"
            >
                Save Reading Progress
            </button>
        </form>
    );
}