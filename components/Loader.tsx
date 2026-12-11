interface LoaderProps {
    message?: string;
}

export default function Loader({
    message = "Loading...",
}: LoaderProps) {
    return (
        <div className="flex min-h-40 flex-col items-center justify-center gap-3"
            role="status"
            aria-live="polite"
        >
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-olive-200 border-t-olive-700" />

            <p className="text-sm text-olive-500">
                {message}
            </p>
        </div>
    );
}
