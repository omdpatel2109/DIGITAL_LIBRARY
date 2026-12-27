//fetch the names of authors using the author IDs received from a book's details API
"use client";
import { useQueries } from "@tanstack/react-query";
import { getAuthorDetails } from "@/api/authorApi";

interface BookAuthor {
    author: {
        key: string;
    };
}

export function useBookAuthors(authors: BookAuthor[] = []) {
    //convert author key from /authors/OL23919A to author ID OL23919A
    const authorIds = authors.map((item) =>
        item.author.key.split("/").filter(Boolean).pop() ?? ""
    );
    //if multiple author so use queries
    const authorQueries = useQueries({
        queries: authorIds.map((authorId) => ({
            queryKey: ["authorDetails", authorId], //identify cached data
            queryFn: () => getAuthorDetails(authorId),
            enabled: Boolean(authorId), //if authorid available then run function otherwise not
        })),
    });

    const authorDetails = authorQueries
        .map((query, index) => ({ //take each query and index from all the queries
            id: authorIds[index], //index of query
            name: query.data?.name, //author name
        }))
        .filter(
            (author): author is { id: string; name: string } => //After filtering, each remaining author object has a valid string ID and string name
                Boolean(author.id && author.name)
        );

    const authorNames = authorDetails.map((author) => author.name);
    const isLoading = authorQueries.some((query) => query.isLoading);

    return {authors: authorDetails, authorNames, isLoading};
}