"use client";
import {BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer} from "recharts";

interface MonthlyCompletionsProps {
    data: {
        month: string;
        books: number;
    }[];
}

export default function MonthlyCompletions({ data }: MonthlyCompletionsProps) {
    const hasData = data.some((item) => item.books > 0);

    return (
        <div className="rounded-xl border border-olive-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <h2 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white">
                Monthly Book Completions
            </h2>

            {!hasData ? (
                <div className="flex h-64 items-center justify-center text-sm text-gray-500 dark:text-slate-400">
                    No completed books this year.
                </div>
            ) : (
                <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3" vertical={false} />

                        <XAxis dataKey="month" tick={{ fontSize: 14 }} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 14 }} />

                        <Tooltip />

                        <Bar
                            dataKey="books"
                            name="Completed Books"
                            fill="#718B65"
                            radius={[5, 5, 0, 0]} //topLeft, topRight, bottomRight, bottomLeft
                        />
                    </BarChart>
                </ResponsiveContainer>
            )}
        </div>
    );
}