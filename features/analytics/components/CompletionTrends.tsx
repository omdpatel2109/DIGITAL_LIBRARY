"use client";
import {LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer} from "recharts";
interface CompletionTrendsProps {
    data: {
        month: string;
        books: number;
    }[];
}

export default function CompletionTrends({ data }: CompletionTrendsProps) {
    const hasData = data.some((item) => item.books > 0);

    return (
        <div className="rounded-xl border border-olive-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <h2 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white">
                Reading Completion Trends
            </h2>

            {!hasData ? (
                <div className="flex h-64 items-center justify-center text-sm text-gray-500 dark:text-slate-400">
                    No reading completion trends available.
                </div>
            ) : (
                // convert chart into responsive
                <ResponsiveContainer width="100%" height={280}>
                    {/* create a line chart for the */}
                    <LineChart data={data}>
                        {/* add grid lines in the chart */}
                        <CartesianGrid strokeDasharray="3" vertical={false} />

                        <XAxis dataKey="month" /> {/*X axis data */}
                        <YAxis allowDecimals={false} /> {/* Y axis data */}

                        {/* display data when hovering */}
                        <Tooltip />

                        {/* Draws the actual line representing data */}
                        <Line type="monotone"
                            dataKey="books"//Tells Recharts which property contains the values for the line
                            name="Total Completed Books"
                            stroke="#718B65" //line color
                            strokeWidth={3}
                            dot={{ r: 4 }}
                            activeDot={{ r: 6 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            )}
        </div>
    );
}