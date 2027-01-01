
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { verifyAuth } from "@/lib/verifyAuth";
import LibraryBook from "@/models/LibraryBook";

// GET - Fetch all books of the logged-in user
export async function GET(request: NextRequest) {
    try {
        // Verify logged-in user
        const user = await verifyAuth(request);

        if (!user) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        await connectDB();

        // Fetch only this user's books
        const books = await LibraryBook.find({
            userId: String(user.id),
        }).sort({ dateAdded: -1 });

        return NextResponse.json({
            success: true,
            books,
        });

    } catch (error) {
        console.error("Failed to fetch library books:", error);

        return NextResponse.json(
            { message: "Failed to fetch library books." },
            { status: 500 }
        );
    }
}

// POST - Add a book to the user's library
export async function POST(request: NextRequest) {
    try {
        // Verify logged-in user
        const user = await verifyAuth(request);

        if (!user) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        const body = await request.json();

        // Validate required fields
        if (
            typeof body.id !== "string" || !body.id.trim() ||
            typeof body.title !== "string" || !body.title.trim() ||
            !Array.isArray(body.authors) ||
            !body.authors.every((author: unknown) => typeof author === "string")
        ) {
            return NextResponse.json(
                { message: "Invalid book data." },
                { status: 400 }
            );
        }

        await connectDB();

        // Add book or update its existing metadata
        const book = await LibraryBook.findOneAndUpdate(
            {
                userId: String(user.id),
                id: body.id.trim(),
            },
            {
                $setOnInsert: {
                    userId: String(user.id),
                    id: body.id.trim(),
                    title: body.title.trim(),
                    authors: body.authors,
                    coverId: body.coverId,
                    firstPublishYear: body.firstPublishYear,
                    rating: body.rating,
                    ratingsCount: body.ratingsCount,
                    genres: body.genres,
                    status: "want-to-read",
                    isFavorite: false,
                    collectionIds: [],
                    dateAdded: new Date(),
                },
            },
            {
                new: true,
                upsert: true,
                runValidators: true,
            }
        );

        return NextResponse.json({
            success: true,
            message: "Book added to library successfully.",
            book,
        }, { status: 201 });

    } catch (error) {
        console.error("Failed to add book:", error);

        return NextResponse.json(
            { message: "Failed to add book to library." },
            { status: 500 }
        );
    }
}
