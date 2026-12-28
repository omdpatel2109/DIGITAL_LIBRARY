"use client";
import { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";

interface SuccessMessageProps {
    message: string;
    isVisible: boolean;
    onClose: () => void;
    duration?: number;
}

export default function SuccessMessage({message, isVisible, onClose, duration = 3000}: SuccessMessageProps) {

    useEffect(() => {
        if (!isVisible) return;
        const timer = setTimeout(onClose, duration);
        return () => clearTimeout(timer);
    }, [isVisible, duration, onClose]);

    if (!isVisible) return null;

    return (
        <div role="status" aria-live="polite"
            className="fixed right-5 top-5 z-[100] flex w-[calc(100%-40px)] max-w-sm items-center gap-3 rounded-xl border border-green-200 bg-white p-4 shadow-lg animate-in slide-in-from-right-5 fade-in duration-300 dark:border-green-800 dark:bg-slate-900">
            <CheckCircle2 size={24} className="shrink-0 text-green-600 dark:text-green-400"/>
            <p className="flex-1 text-sm font-medium text-slate-800 dark:text-slate-100">
                {message}
            </p>
            <button type="button" onClick={onClose} aria-label="Close success message"
                className="shrink-0 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white currsor-pointer">
                <X size={18} />
            </button>
        </div>
    );
}