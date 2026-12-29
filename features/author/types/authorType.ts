// Author information
export interface Author {
    key: string;
    name: string;
    personal_name?: string;
    birth_date?: string;
    death_date?: string;
    bio?: string | {
        type?: {
            key?: string;
        };
        value: string;
    };
    photos?: number[];
    alternate_names?: string[];
    links?: AuthorLink[];
}

// Author external links
export interface AuthorLink {
    title?: string;
    url: string;
    type?: {
        key?: string;
    };
}

// Author works
export interface AuthorWork {
    key: string;
    title: string;
    edition_count?: number;
    cover_id?: number;
    covers?: number[];
    first_publish_year?: number;
    rating?: number;
    ratingsCount?: number;
}

// Author works API response
export interface AuthorWorksResponse {
    size: number;
    entries: AuthorWork[];
}