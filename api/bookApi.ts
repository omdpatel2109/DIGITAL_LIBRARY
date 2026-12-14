import api from "@/lib/api";
import type { BookSearchResponse, BookDetails, BookEditionsResponse, SubjectBooksResponse} from "@/features/books/types/bookType";

// Search books
export async function searchBooks( query: string, page: number = 1, limit: number = 20): Promise<BookSearchResponse> {
    const response = await api.get<BookSearchResponse>(
        "/search.json", {
            params: {
                q: query,
                page,
                limit,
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