// Reading progress for an individual book
export type ReadingProgressType = "pages" | "percentage";

export interface ReadingProgress {
    bookId: string;
    startDate?: string;
    completionDate?: string;
    progressType?: ReadingProgressType;
    currentPage: number;
    totalPages: number;
    percentage?: number;
    updatedAt: string;
}

// Personal notes for a book
export interface ReadingNote {
    id: string;
    bookId: string;
    content: string;
    createdAt: string;
    updatedAt: string;
}

// Book rating and review
export interface BookReview {
    id: string;
    bookId: string;
    rating: number;
    review: string;
    createdAt: string;
    updatedAt: string;
}

// Annual reading goal
export interface ReadingGoal {
    year: number;
    targetBooks: number;
    updatedAt: string;
}