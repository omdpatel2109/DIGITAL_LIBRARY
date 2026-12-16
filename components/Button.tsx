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
        primary: "bg-primary text-white hover:bg-primary-hover",
        secondary: "border border-olive-500 text-primary hover:bg-olive-200",
        danger: "bg-red-600 text-white hover:bg-red-700",
    };

    return (
        <button className={`rounded-md px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer ${variants[variant]} ${className}`}
            {...props}>
            {children}
        </button>
    );
}