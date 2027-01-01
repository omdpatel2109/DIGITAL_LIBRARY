
import mongoose, { Schema, model, models } from "mongoose";

const LibraryBookSchema = new Schema(
    {
        userId: {
            type: String,
            required: true,
        },
        id: {
            type: String,
            required: true,
        },
        title: {
            type: String,
            required: true,
        },
        authors: {
            type: [String],
            default: [],
        },
        coverId: Number,
        firstPublishYear: Number,
        rating: Number,
        ratingsCount: Number,
        genres: {
            type: [String],
            default: [],
        },
        status: {
            type: String,
            enum: ["want-to-read", "currently-reading", "completed"],
            default: "want-to-read",
        },
        isFavorite: {
            type: Boolean,
            default: false,
        },
        collectionIds: {
            type: [String],
            default: [],
        },
        dateAdded: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true,
    }
);

LibraryBookSchema.index(
    { userId: 1, id: 1 },
    { unique: true }
);

const LibraryBook =
    models.LibraryBook ||
    model("LibraryBook", LibraryBookSchema);

export default LibraryBook;
