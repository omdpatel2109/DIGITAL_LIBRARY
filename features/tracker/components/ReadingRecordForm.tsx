"use client";
import { useEffect, useState } from "react";
import type {LibraryBook, ReadingStatus} from "@/features/library/types/libraryType";
import type {ReadingProgress, ReadingProgressType} from "@/features/tracker/types/trackerType";
import {calculateReadingPercentage, getLocalDateString} from "@/features/tracker/utils/trackerUtils";

interface ReadingRecordFormProps {
    book: LibraryBook;
    progress?: ReadingProgress;
    onSave: (progress: ReadingProgress) => void;
    onStatusChange: (bookId: string, status: ReadingStatus, completionDate?: string) => void;
}

export default function ReadingRecordForm({book, progress, onSave, onStatusChange}: ReadingRecordFormProps) {

    const [startDate, setStartDate] = useState(progress?.startDate ?? "");
    const [completionDate, setCompletionDate] = useState(progress?.completionDate ?? "");
    const [currentPage, setCurrentPage] = useState(String(progress?.currentPage ?? 0));
    const [totalPages, setTotalPages] = useState(String(progress?.totalPages ?? 0));
    const [progressType, setProgressType] = useState<ReadingProgressType>(progress?.progressType ?? "pages");

    const [percentage, setPercentage] = useState(
        String(progress?.percentage ??
            calculateReadingPercentage(progress?.currentPage ?? 0, progress?.totalPages ?? 0)
        )
    );

    // Update form values when another book is selected
    // or when its saved progress changes.
    useEffect(() => {
        setStartDate(progress?.startDate ?? "");
        setCompletionDate(progress?.completionDate ?? "");
        setCurrentPage(String(progress?.currentPage ?? 0));
        setTotalPages(String(progress?.totalPages ?? 0));
        setProgressType(progress?.progressType ?? "pages");
        setPercentage(
            String(progress?.percentage ??
                calculateReadingPercentage(progress?.currentPage ?? 0, progress?.totalPages ??0)
            )
        );

    }, [progress]);

    // Save reading progress.
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {

        event.preventDefault();
        const current = Number(currentPage);
        const total = Number(totalPages);
        const percent = Number(percentage);

        // Validate page-based progress.
        if(progressType === "pages"){
            if(!Number.isInteger(current) || !Number.isInteger(total) || current < 0 || total < 0 || current > total){
                return;
            }
        }

        // Validate percentage-based progress.
        if(progressType === "percentage"){
            if(percentage.trim() === "" || !Number.isFinite(percent) || percent < 0 || percent > 100){
                return;
            }
        }

        // Completion date cannot be earlier than start date.
        if(startDate && completionDate && completionDate < startDate){
            return;
        }

        onSave({ bookId: book.id, startDate: startDate || undefined,
            completionDate: book.status === "completed"
                ? completionDate || getLocalDateString() : undefined,
            progressType,
            currentPage: current,
            totalPages: total,
            percentage: progressType === "percentage" ? percent : undefined,
            updatedAt: new Date().toISOString(),
        });
    };

    // Automatically set or clear completion date
    // when reading status changes.
    const handleStatusChange = (status: ReadingStatus) => {
        const nextCompletionDate = status === "completed"
            ? progress?.completionDate ?? getLocalDateString() : undefined;

        setCompletionDate(nextCompletionDate ?? "");
        onStatusChange(book.id, status, nextCompletionDate);
    };

    return (
        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <h3 className="font-semibold text-olive-800 dark:text-white">
                Reading Record
            </h3>

            {/* Reading Status */}
            <div>
                <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">
                    Reading Status
                </label>
                <select value={book.status} onChange={(event) =>
                        handleStatusChange(event.target.value as ReadingStatus)
                    } className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white">

                    <option value="want-to-read">Want to Read</option>
                    <option value="currently-reading">Currently Reading</option>
                    <option value="completed">Completed</option>
                </select>

            </div>
            {/* Reading Dates */}
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="mb-1 block text-xs text-gray-600 dark:text-gray-400">
                        Start Date
                    </label>
                    <input type="date" value={startDate}
                        onChange={(event) => setStartDate(event.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-2 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"/>
                </div>

                <div>
                    <label className="mb-1 block text-xs text-gray-600 dark:text-gray-400">
                        Completion Date
                    </label>
                    <input type="date" value={completionDate}
                        disabled={book.status !== "completed"}
                        onChange={(event) => setCompletionDate(event.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-2 py-2 text-sm disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-white"/>
                </div>
            </div>

            {/* Progress Type */}
            <div>
                <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">
                    Progress Type
                </label>
                <select value={progressType}
                    onChange={(event) => setProgressType(event.target.value as ReadingProgressType)}
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white">

                    <option value="pages">
                        Page Based
                    </option>
                    <option value="percentage">
                        Percentage Based
                    </option>
                </select>

            </div>

            {/* Page Based Progress */}
            {progressType === "pages" ? (
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="mb-1 block text-xs text-gray-600 dark:text-gray-400">
                            Current Page
                        </label>
                        <input type="number" min="0" max={totalPages || undefined}
                            step="1" value={currentPage}
                            onChange={(event) => setCurrentPage(event.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"/>

                    </div>

                    <div>
                        <label className="mb-1 block text-xs text-gray-600 dark:text-gray-400">
                            Total Pages
                        </label>

                        <input type="number" min="0" step="1" value={totalPages}
                            onChange={(event) => setTotalPages(event.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"/>
                    </div>
                </div>
            ) : (
                // Percentage Based Progress
                <div>
                    <label className="mb-1 block text-xs text-gray-600 dark:text-gray-400">
                        Progress Percentage (%)
                    </label>
                    <input type="number" min="0" max="100" step="1" value={percentage}
                        onChange={(event) => setPercentage(event.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"/>
                </div>

            )}

            {/* Save Button */}
            <button type="submit"
                className="w-full rounded-lg bg-olive-700 px-4 py-2 text-sm font-medium text-white hover:bg-olive-800 cursor-pointer">
                Save Reading Progress
            </button>
        </form>
    );
}