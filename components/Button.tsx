import type { ButtonHTMLAttributes, ReactNode } from "react";
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: "primary" | "secondary" | "danger";
}

export default function Button({
    children,
    variant = "primary",
    className = "",
    ...props
}: ButtonProps) {
    const variants = {
        primary: "bg-olive-700 text-white hover:bg-olive-800",
        secondary: "border border-olive-500 text-olive-700 hover:bg-olive-200",
        danger: "bg-red-600 text-white hover:bg-red-700",
    };

    return (
        <button className={`rounded-md px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
            {...props}>
            {children}
        </button>
    );
}