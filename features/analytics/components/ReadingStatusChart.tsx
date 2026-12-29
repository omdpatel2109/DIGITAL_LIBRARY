"use client";
import {PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

interface ReadingStatusChartProps {
    data: {
        name: string;
        value: number;
    }[];
}

const COLORS = ["#A3A3A3", "#A3A86B", "#718B65"];

export default function ReadingStatusChart({ data }: ReadingStatusChartProps) {
    const hasData = data.some((item) => item.value > 0);

    return (
        <div className="rounded-xl border border-olive-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <h2 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white">
                Reading Status
            </h2>

            {!hasData ? (
                <div className="flex h-64 items-center justify-center text-sm text-gray-500 dark:text-slate-400">
                    No reading status data available.
                </div>
            ) : (
                <ResponsiveContainer width="100%" height={280}>
                    <PieChart> {/* This creates the main pie chart area */}
                        {/* it creates the actual pie chart */}
                        <Pie data={data} dataKey="value" nameKey="name"
                            cx="50%" cy="50%"
                            outerRadius={90} paddingAngle={3}>
                            {/* create pie for the each status */}
                            {data.map((item, index) => (
                                <Cell key={item.name}
                                    fill={COLORS[index]}
                                    />
                            ))}
                        </Pie>

                        <Tooltip />
                        {/* Legend displays the names of the reading status along with their colors */}
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            )}
        </div>
    );
}