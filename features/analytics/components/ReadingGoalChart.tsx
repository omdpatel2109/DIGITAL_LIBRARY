"use client";
import {RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer, Tooltip} from "recharts";

interface ReadingGoalChartProps {
    targetBooks: number;
    completedBooks: number;
    progress: number;
    remainingBooks: number;
}

export default function ReadingGoalChart({targetBooks, completedBooks, progress, remainingBooks}: ReadingGoalChartProps) {
    //This creates the data array required by Recharts
    const data = [{ name: "Goal Progress", value: progress }];

    return (
        <div className="rounded-xl border border-olive-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <h2 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white">
                Annual Reading Goal
            </h2>

            {targetBooks <= 0 ? (
                <div className="flex h-64 items-center justify-center text-sm text-gray-500 dark:text-slate-400">
                    Set an annual reading goal to view your progress.
                </div>
            ) : (
                <>
                    <div className="relative h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadialBarChart data={data} //Passes the chart data
                                cx="50%" cy="50%" //center placed on 50% height n width
                                innerRadius="70%"
                                outerRadius="100%"
                                startAngle={90} //starting angle start from 90 degree
                                endAngle={-270}>
                                {/* This configures the numerical scale of your radial chart */}
                                <PolarAngleAxis //50% complete then show 50% for that
                                    type="number"
                                    domain={[0, 100]}
                                    tick={false} //remove the 10 20 no. display around the circle
                                /> 
                                
                                {/* This component actually draws the circular progress bar - completed bar */}
                                <RadialBar
                                    dataKey="value"
                                    cornerRadius={10}
                                    fill="#718B65"
                                    background/>

                                <Tooltip formatter={(value) => [`${value}%`, "Progress"]}/>
                            </RadialBarChart>
                        </ResponsiveContainer>

                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-bold text-olive-800 dark:text-white">
                                {progress}%
                            </span>

                            <span className="text-sm text-gray-500 dark:text-slate-400">
                                Completed
                            </span>
                        </div>
                    </div>

                    <div className="mt-3 space-y-2 text-center text-sm text-gray-600 dark:text-slate-300">
                        <p>
                            <strong>{completedBooks}</strong> of{" "}
                            <strong>{targetBooks}</strong> books completed
                        </p>    
                        <p>
                            {remainingBooks} books remaining
                        </p>
                    </div>
                </>
            )}
        </div>
    );
}