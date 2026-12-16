
export interface RecentlyViewedBook {
    id: string;
    title: string;
    authors: string[];
    coverId?: number;
    firstPublishYear?: number;
    rating?: number;
    ratingsCount?: number;
    viewedAt: string;
}
