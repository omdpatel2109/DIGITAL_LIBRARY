//first page after login
import Home from "@/features/home/components/Home";
import MyLibrary from "@/features/library/components/MyLibraryPage";

export default function HomePage() {

    return (
        <div className="space-y-10">
            <MyLibrary />
        </div>
    );
}
