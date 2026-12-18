"use client";
import { useCallback, useEffect, useState } from "react";
import type { ReadingGoal } from "@/features/tracker/types/trackerType";
import { getReadingGoal, saveReadingGoal } from "@/features/tracker/utils/trackerStorage";

export function useReadingGoal() {
    const [goal, setGoal] = useState<ReadingGoal | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const storedGoal = getReadingGoal();
        // Don't carry last year's goal into the new year
        if(storedGoal?.year === new Date().getFullYear()){
            setGoal(storedGoal);
        }
        setIsLoading(false);
    }, []);

    const updateGoal = useCallback((targetBooks: number) => {
        const updatedGoal = saveReadingGoal(targetBooks);
        setGoal(updatedGoal);
    }, []);

    return { goal, isLoading, updateGoal };
}