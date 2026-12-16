import api from "@/lib/api";
import type { BookSearchResponse, BookDetails, BookEditionsResponse, SubjectBooksResponse} from "@/features/books/types/bookType";
import axios from "axios";

// Search books
export async function searchBooks(
    query: string,
    page: number = 1,
    limit: number = 20
): Promise<BookSearchResponse> {
    try {
        const response = await api.get<BookSearchResponse>(
            "/search.json",
            {
                params: {
                    q: query.trim(),
                    page,
                    limit,
                },
            }
        );

        return response.data;
    }catch(error){
        if(axios.isAxiosError(error)){
            console.log("Status:", error.response?.status);
            console.log("Error response:", error.response?.data);
            console.log("Request URL:", error.config?.url);
            console.log("Request params:", error.config?.params);
        }

        throw error;
    }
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