
import {
    BookOpen,
    BookCheck,
    BookMarked,
    BookPlus,
} from "lucide-react";

interface LibraryStatsProps {
    totalBooks: number;
    completedBooks: number;
    currentlyReading: number;
    wantToRead: number;
}

export default function LibraryStats({
    totalBooks,
    completedBooks,
    currentlyReading,
    wantToRead,
}: LibraryStatsProps) {
    const stats = [
        {
            title: "Total Books",
            value: totalBooks,
            icon: BookOpen,
        },
        {
            title: "Completed",
            value: completedBooks,
            icon: BookCheck,
        },
        {
            title: "Currently Reading",
            value: currentlyReading,
            icon: BookMarked,
        },
        {
            title: "Want to Read",
            value: wantToRead,
            icon: BookPlus,
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                        key={stat.title}
                        className="rounded-xl border border-olive-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500 dark:text-slate-400">
                                    {stat.title}
                                </p>

                                <h3 className="mt-2 text-3xl font-bold text-olive-800 dark:text-white">
                                    {stat.value}
                                </h3>
                            </div>

                            <div className="rounded-lg bg-olive-100 p-3 text-olive-700 dark:bg-slate-800 dark:text-olive-300">
                                <Icon size={24} />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
