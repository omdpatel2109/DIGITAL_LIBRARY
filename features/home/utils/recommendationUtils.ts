import type { LibraryBook } from "@/features/library/types/libraryType";
// Get the user's most common reading interests.
export function getTopReadingInterests(books: LibraryBook[], limit: number = 3): string[]{//max 3 genre
    const subjectCounts = new Map<string, number>();

    books.forEach((book) => {
        //if same genre appear multiple time then set convert it into single and increase count so use set
        const uniqueSubjects = new Set((book.genres ?? [])
            .map((subject) =>
                subject.trim().toLowerCase().replaceAll("_", " ")
            ).filter(Boolean)
        );

        uniqueSubjects.forEach((subject) => {
            subjectCounts.set(subject, (subjectCounts.get(subject) ?? 0) + 1);
        });
    });

    return [...subjectCounts.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit)
        .map(([subject]) => subject); //extract only subject name
}