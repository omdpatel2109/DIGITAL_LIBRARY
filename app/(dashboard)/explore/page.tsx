
import { Suspense } from "react";
import Loader from "@/components/Loader";
import Explore from "@/features/explore/components/Explore";

export default function ExplorePage() {
    return (
        <Suspense fallback={<Loader />}>
            <Explore />
        </Suspense>
    );
}