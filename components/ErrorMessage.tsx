import { AlertCircle } from "lucide-react";

interface ErrorMessageProps {
    message: string;
}

export default function ErrorMessage({message}: ErrorMessageProps) {
    return (
        <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4"
            role="alert"
        >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />

            <p className="text-sm text-red-700">
                {message}
            </p>
        </div>
    );
}
