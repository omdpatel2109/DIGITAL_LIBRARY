import { BookOpen } from "lucide-react";

interface EmptyStateProps {
    title: string;
    description?: string;
}

export default function EmptyState({title, description}: EmptyStateProps) {
    return (
        <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-olive-300 bg-olive-200/40 p-6 text-center">
            <BookOpen className="mb-3 h-10 w-10 text-olive-500" />

            <h2 className="text-lg font-semibold text-olive-700">
                {title}
            </h2>

            {description && (
                <p className="mt-2 max-w-md text-sm text-olive-500">
                    {description}
                </p>
            )}
        </div>
    );
}
