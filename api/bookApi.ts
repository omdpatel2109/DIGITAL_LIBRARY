import api from "@/lib/api";
import type {BookSearchResponse, BookSearchOptions, BookDetails, BookEditionsResponse,SubjectBooksResponse, BookRatingsResponse } from "@/features/books/types/bookType";

// Search books
export async function searchBooks({query, searchType = "all", genre, language, yearFrom, yearTo,sort = "relevance", page = 1, limit = 20}: BookSearchOptions): Promise<BookSearchResponse> {
    const searchTerm = query.trim();
    // Build search conditions
    const searchConditions: string[] = [];
    if(searchTerm){
        if(searchType === "title"){
            searchConditions.push(`title:"${searchTerm}"`); // show the result for the title search
        }else if(searchType === "author"){
            searchConditions.push(`author:"${searchTerm}"`);
        }else if(searchType === "isbn"){
            searchConditions.push(`isbn:${searchTerm}`);
        }else{
            searchConditions.push(searchTerm);
        }
    }

    // Genre filter
    if(genre){
        searchConditions.push(`subject:"${genre}"`);
    }
    // Language filter
    if(language){
        searchConditions.push(`language:${language}`);
    }

    // Publication year filter
    if(yearFrom && yearTo){
        searchConditions.push(`first_publish_year:[${yearFrom} TO ${yearTo}]`);
    }else if(yearFrom){
        searchConditions.push(`first_publish_year:[${yearFrom} TO *]`);
    }else if(yearTo){
        searchConditions.push(`first_publish_year:[* TO ${yearTo}]`);
    }

    // Use wildcard when only sorting all books - if query then combine them using AND
    const searchQuery = searchConditions.length > 0 ? searchConditions.join(" AND ") : "*";

    // Sorting options
    const sortOptions: Record<string, string | undefined> = {relevance: undefined, rating: "rating desc", newest: "new", oldest: "old",};

    const response = await api.get<BookSearchResponse>("/search.json", {
        params: {
            q: searchQuery,
            page,
            limit,
            sort: sortOptions[sort],
            fields: ["key", "title", "author_name", "author_key", "cover_i", "first_publish_year", "edition_count", "isbn", "language", "subject","ratings_average", "ratings_count"].join(","),
            },
        }
    );
    return response.data;
}

// Get book details
export async function getBookDetails( workId: string ): Promise<BookDetails> {
    const response = await api.get<BookDetails>(`/works/${workId}.json`);
    return response.data;
}

// Get book editions
export async function getBookEditions( workId: string ): Promise<BookEditionsResponse> {
    const response = await api.get<BookEditionsResponse>(`/works/${workId}/editions.json`);
    return response.data;
}

// Get books by subject => encodeURIComponent - convert space and special char into safe format (e.g. %20)
export async function getBooksBySubject( subject: string, limit: number = 20): Promise<SubjectBooksResponse> {
    const response = await api.get<SubjectBooksResponse>(`/subjects/${encodeURIComponent(subject)}.json`,{
            params: {
                limit,
            },
        }
    );
    return response.data;
}

// Get popular and highly rated books
export async function getPopularBooks(limit: number = 10): Promise<BookSearchResponse> {
    const response = await api.get<BookSearchResponse>("/search.json", {
        params: {
            q: "ratings_count:[100 TO *]",
            sort: "rating desc",
            limit,
            fields: "key,title,author_name,first_publish_year,cover_i,ratings_average,ratings_count,subject",
        },
    });
    return response.data;
}

export async function getBookRatings(workId: string): Promise<BookRatingsResponse> {
    const response = await api.get<BookRatingsResponse>(`/works/${workId}/ratings.json`);
    return response.data;
}