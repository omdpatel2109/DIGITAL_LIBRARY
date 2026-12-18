import { Suspense } from "react";
import AuthorProfile from "@/features/author/components/AuthorProfile";
import Loader from "@/components/Loader";

interface AuthorPageProps {
    params: Promise<{id: string;}>;
}

// Access dynamic route parameters inside Suspense
async function AuthorPageContent({ params }: AuthorPageProps) {
    const { id } = await params;

    return <AuthorProfile authorId={id} />;
}

export default function AuthorPage({ params }: AuthorPageProps) {
    return (
        <Suspense fallback={<Loader />}>
            <AuthorPageContent params={params} />
        </Suspense>
    );
}
