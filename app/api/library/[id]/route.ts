
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { verifyAuth } from "@/lib/verifyAuth";
import LibraryBook from "@/models/LibraryBook";

interface RouteContext {
    params: Promise<{ id: string }>;
}

// PATCH - Update a saved book
export async function PATCH(
    request: NextRequest,
    { params }: RouteContext
) {
    try {
        const user = await verifyAuth(request);

        if (!user) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        const { id } = await params;
        const body = await request.json();

        const allowedFields = [
            "status",
            "isFavorite",
            "collectionIds",
            "rating",
            "ratingsCount",
        ];

        const updates: Record<string, unknown> = {};

        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(body, field)) {
                updates[field] = body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return NextResponse.json(
                { message: "No valid fields provided." },
                { status: 400 }
            );
        }

        // Validate updates
        if (
            updates.status !== undefined &&
            !["want-to-read", "currently-reading", "completed"].includes(
                updates.status as string
            )
        ) {
            return NextResponse.json(
                { message: "Invalid reading status." },
                { status: 400 }
            );
        }

        if (
            updates.isFavorite !== undefined &&
            typeof updates.isFavorite !== "boolean"
        ) {
            return NextResponse.json(
                { message: "Invalid favorite value." },
                { status: 400 }
            );
        }

        if (
            updates.collectionIds !== undefined &&
            (!Array.isArray(updates.collectionIds) ||
                !updates.collectionIds.every(
                    (item: unknown) => typeof item === "string"
                ))
        ) {
            return NextResponse.json(
                { message: "Invalid collection IDs." },
                { status: 400 }
            );
        }

        if (
            updates.rating !== undefined &&
            (typeof updates.rating !== "number" ||
                !Number.isFinite(updates.rating))
        ) {
            return NextResponse.json(
                { message: "Invalid rating." },
                { status: 400 }
            );
        }

        if (
            updates.ratingsCount !== undefined &&
            (!Number.isInteger(updates.ratingsCount) ||
                (updates.ratingsCount as number) < 0)
        ) {
            return NextResponse.json(
                { message: "Invalid ratings count." },
                { status: 400 }
            );
        }

        await connectDB();

        // Update only the logged-in user's book
        const book = await LibraryBook.findOneAndUpdate(
            {
                userId: String(user.id),
                id,
            },
            { $set: updates },
            {
                new: true,
                runValidators: true,
            }
        );

        if (!book) {
            return NextResponse.json(
                { message: "Book not found." },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Book updated successfully.",
            book,
        });

    } catch (error) {
        console.error("Failed to update book:", error);

        return NextResponse.json(
            { message: "Failed to update book." },
            { status: 500 }
        );
    }
}

// DELETE - Remove a saved book
export async function DELETE(
    request: NextRequest,
    { params }: RouteContext
) {
    try {
        const user = await verifyAuth(request);

        if (!user) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        const { id } = await params;

        await connectDB();

        // Delete only the logged-in user's book
        const book = await LibraryBook.findOneAndDelete({
            userId: String(user.id),
            id,
        });

        if (!book) {
            return NextResponse.json(
                { message: "Book not found." },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Book removed successfully.",
        });

    } catch (error) {
        console.error("Failed to remove book:", error);

        return NextResponse.json(
            { message: "Failed to remove book." },
            { status: 500 }
        );
    }
}
