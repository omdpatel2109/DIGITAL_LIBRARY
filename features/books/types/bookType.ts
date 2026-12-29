//Represents one book returned by the search API
export interface BookSearchItem {
    key: string;
    title: string;
    author_name?: string[];
    author_key?: string[];
    first_publish_year?: number;
    cover_i?: number; // book cover image id
    edition_count?: number;
    isbn?: string[];
    language?: string[];
    subject?: string[];
    ratings_average?: number;
    ratings_count?: number;
}

//Represents the complete search response
export interface BookSearchResponse {
    numFound: number;
    numFoundExact?: boolean; //verify the found book's number is exact or not
    start: number; //Starting position of the returned results
    docs: BookSearchItem[]; //Array of books returned by the API
}

export interface BookAuthor {
    author: {
        key: string;
    };
}

//BookDetails
export interface BookDetails {
    key: string;
    title: string;
    description?: string | {
        type?: {
            key?: string;
        };
        value: string;
    };
    covers?: number[];
    authors?: BookAuthor[];
    subjects?: string[];
    subject_places?: string[];
    subject_people?: string[];
}

//BookEdition section book's interface
export interface BookEdition {
    key: string;
    title: string;
    isbn_10?: string[];
    isbn_13?: string[];
    publishers?: string[];
    publish_date?: string;
    number_of_pages?: number;
    covers?: number[];
    languages?: { key: string }[];
    physical_format?: string;
    ocaid?: string;
}

export interface BookEditionsResponse {
    size: number;
    entries: BookEdition[]; //edition details of books
}

//search by subject/genre
export interface SubjectBook {
    key: string;
    title: string;
    edition_count?: number;
    cover_id?: number;
    first_publish_year?: number;
    authors?: {
        name: string;
        key: string;
    }[];
    ratings_average?: number;
    ratings_count?: number;
}

export interface SubjectBooksResponse {
    key: string;
    name: string;
    subject_type?: string;
    work_count: number;
    works: SubjectBook[];
}

export type BookSearchType = "all" | "title" | "author" | "isbn";

export type BookSortOption = | "relevance" | "rating" | "newest" | "oldest";

export interface BookSearchOptions {
    query: string;
    searchType?: BookSearchType;
    genre?: string;
    language?: string;
    yearFrom?: number;
    yearTo?: number;
    sort?: BookSortOption;
    page?: number;
    limit?: number;
}

export interface BookRatingsResponse {
    summary: {
        average?: number | null;
        count?: number | null;
    };
}