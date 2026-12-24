import api from "@/lib/api";
import type { Author, AuthorWorksResponse } from "@/features/author/types/authorType";

// Get author details
export async function getAuthorDetails(authorId: string): Promise<Author> {
    const response = await api.get<Author>(`/authors/${authorId}.json`);
    return response.data;
}

// Get books written by an author
export async function getAuthorWorks( authorId: string, limit: number = 20, offset: number = 0): Promise<AuthorWorksResponse> {
    const response = await api.get<AuthorWorksResponse>(`/authors/${authorId}/works.json`, {
            params: {
                limit,
                offset, // how many books want to skip, offset=10 skip first 10 books
            },
        }
    );
    return response.data;
}