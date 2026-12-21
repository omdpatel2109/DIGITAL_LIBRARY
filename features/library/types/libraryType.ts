export type ReadingStatus =
    | "want-to-read"
    | "currently-reading"
    | "completed";

export interface LibraryBook {
    id: string;
    title: string;
    authors: string[];
    coverId?: number;
    firstPublishYear?: number;
    rating?: number;
    ratingsCount?: number;
    genres?: string[];
    status: ReadingStatus;
    isFavorite: boolean;
    collectionIds: string[];
    dateAdded: string;
}

export interface BookCollection {
    id: string;
    name: string;
    description?: string;
    bookIds: string[];
    createdAt: string;
}
