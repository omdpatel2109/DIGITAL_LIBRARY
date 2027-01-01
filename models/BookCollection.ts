
import mongoose, { Schema, model, models } from "mongoose";

const BookCollectionSchema = new Schema(
    {
        userId: {
            type: String,
            required: true,
        },
        id: {
            type: String,
            required: true,
        },
        name: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            default: "",
        },
        bookIds: {
            type: [String],
            default: [],
        },
        createdAt: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true,
    }
);

BookCollectionSchema.index(
    { userId: 1, id: 1 },
    { unique: true }
);

const BookCollection =
    models.BookCollection ||
    model("BookCollection", BookCollectionSchema);

export default BookCollection;
