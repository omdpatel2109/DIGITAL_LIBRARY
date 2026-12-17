import api from "@/lib/api";
import axios from "axios";
import type {BookSearchResponse, BookSearchOptions, BookDetails, BookEditionsResponse,SubjectBooksResponse } from "@/features/books/types/bookType";

// Search books
export async function searchBooks({query, searchType = "all", genre, language, yearFrom, yearTo,
sort = "relevance", page = 1, limit = 20}: BookSearchOptions): Promise<BookSearchResponse> {

    const searchTerm = query.trim();
    // Build the main search query
    let searchQuery = searchTerm;

    if(searchType === "title"){
        searchQuery = `title:"${searchTerm}"`;
    }else if(searchType === "author") {
        searchQuery = `author:"${searchTerm}"`;
    }else if(searchType === "isbn") {
        searchQuery = `isbn:${searchTerm}`;
    }

    // Apply genre filter
    if(genre){
        searchQuery += ` AND subject:"${genre}"`;
    }

    // Apply language filter
    if(language){
        searchQuery += ` AND language:${language}`;
    }

    // Apply publication year filter
    if(yearFrom && yearTo){
        searchQuery += ` AND first_publish_year:[${yearFrom} TO ${yearTo}]`;
    }else if(yearFrom){
        searchQuery += ` AND first_publish_year:[${yearFrom} TO *]`;
    }else if(yearTo){
        searchQuery += ` AND first_publish_year:[* TO ${yearTo}]`;
    }

    // Map sorting options to Open Library sorting values
    const sortOptions: Record<string, string | undefined> = {
        relevance: undefined, rating: "rating desc", newest: "new", oldest: "old",
    };

    const response = await api.get<BookSearchResponse>(
        "/search.json",
        {
            params: {
                q: searchQuery,
                page,
                limit,
                sort: sortOptions[sort],
                fields: ["key", "title", "author_name", "author_key", "cover_i",
                    "first_publish_year", "edition_count", "isbn", "language",
                    "subject", "ratings_average", "ratings_count",
                ].join(","),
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

// Get books by subject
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
export async function getPopularBooks(
    limit: number = 10
): Promise<BookSearchResponse> {
    const response = await api.get<BookSearchResponse>("/search.json", {
        params: {
            q: "ratings_count:[100 TO *]",
            sort: "rating desc",
            limit,
            fields: "key,title,author_name,first_publish_year,cover_i,ratings_average,ratings_count",
        },
    });

    return response.data;
}