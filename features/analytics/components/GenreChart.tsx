
"use client";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

interface GenreChartProps {
    data: {
        genre: string;
        books: number;
    }[];
}

export default function GenreChart({ data }: GenreChartProps) {
    const topGenres = data.slice(0, 5);

    return (
        <div className="rounded-xl border border-olive-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <h2 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white">
                Favourite Genres
            </h2>

            {topGenres.length === 0 ? (
                <div className="flex h-64 items-center justify-center text-sm text-gray-500 dark:text-slate-400">
                    No genre information available.
                </div>
            ) : (
                <ResponsiveContainer width="100%" height={280}>
                    <BarChart
                        data={topGenres}
                        layout="vertical"
                        margin={{ left: 10, right: 15 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} />

                        <XAxis type="number" allowDecimals={false} />
                        <YAxis
                            type="category"
                            dataKey="genre"
                            width={100}
                        />

                        <Tooltip />

                        <Bar
                            dataKey="books"
                            name="Books"
                            fill="#89945E"
                            radius={[0, 5, 5, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            )}
        </div>
    );
}
