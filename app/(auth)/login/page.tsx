import Link from "next/link";
import { BookOpen } from "lucide-react";
import LoginForm from "@/features/auth/components/LoginForm";
import SideBar from "@/components/SideBar";
import Header from "@/components/Header";

export default function LoginPage() {
    return (
        <main className="min-h-screen bg-white">
            <div className="mx-auto flex min-h-screen max-h-full max-w-full flex-col overflow-hidden bg-olive-200">

                {/* Login Content */}
                <section className="flex flex-1 items-center justify-center ">

                    <div className="w-full max-w-full">
                        <LoginForm />
                    </div>
                </section>
            </div>
        </main>
    );
}
