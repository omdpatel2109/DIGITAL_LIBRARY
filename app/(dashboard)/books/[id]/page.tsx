import Loader from "@/components/Loader";
import BookDetails from "@/features/books/components/BookDetails";
import { Suspense } from "react";

export default function BookDetailsPage() {

    return (
        <div className="space-y-10">
            <Suspense fallback={<Loader />}>
                <BookDetails />
            </Suspense>
        </div>
    );
}
