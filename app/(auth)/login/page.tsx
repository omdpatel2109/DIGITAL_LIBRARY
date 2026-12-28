import LoginForm from "@/features/auth/components/LoginForm";

export default function LoginPage() {
    return (
        <main className="min-h-screen bg-white dark:bg-slate-950">
            <div className="mx-auto flex min-h-screen max-h-full max-w-full flex-col overflow-hidden bg-olive-200 dark:bg-slate-900">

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