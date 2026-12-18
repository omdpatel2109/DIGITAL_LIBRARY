"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import type { BookReview } from "@/features/tracker/types/trackerType";

interface ReviewFormProps {
    bookId: string;
    reviews: BookReview[];
    onAdd: (bookId: string, rating: number, review: string) => void;
    onUpdate: (reviewId: string, rating: number, review: string) => void;
    onDelete: (reviewId: string) => void;
}

export default function ReviewForm({
    bookId,
    reviews,
    onAdd,
    onUpdate,
    onDelete,
}: ReviewFormProps) {
    const [rating, setRating] = useState("5");
    const [review, setReview] = useState("");

    const [editingId, setEditingId] = useState<string | null>(null);
    const [editRating, setEditRating] = useState("5");
    const [editReview, setEditReview] = useState("");

    const bookReviews = reviews.filter((item) => item.bookId === bookId);

    const handleAdd = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const value = Number(rating);

        if (value < 1 || value > 5 || !review.trim()) {
            return;
        }

        onAdd(bookId, value, review.trim());
        setRating("5");
        setReview("");
    };

    const handleUpdate = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!editingId || !editReview.trim()) {
            return;
        }

        const value = Number(editRating);

        if (value < 1 || value > 5) {
            return;
        }

        onUpdate(editingId, value, editReview.trim());

        setEditingId(null);
        setEditRating("5");
        setEditReview("");
    };

    return (
        <section className="mt-5 border-t border-olive-100 pt-4 dark:border-slate-700">
            <h3 className="font-semibold text-olive-800 dark:text-white">
                My Reviews
            </h3>

            <form onSubmit={handleAdd} className="mt-3 space-y-3">
                <div>
                    <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">
                        Your Rating
                    </label>

                    <select
                        value={rating}
                        onChange={(event) => setRating(event.target.value)}
                        className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white">
                        {[5, 4, 3, 2, 1].map((value) => (
                            <option key={value} value={value}>
                                {value} / 5 Stars
                            </option>
                        ))}
                    </select>
                </div>

                <textarea
                    value={review}
                    onChange={(event) => setReview(event.target.value)}
                    placeholder="Write your review..."
                    rows={3}
                    className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm outline-none focus:border-olive-600 dark:border-slate-600 dark:bg-slate-800 dark:text-white"/>

                <button
                    type="submit"
                    disabled={!review.trim()}
                    className="rounded-lg bg-olive-700 px-4 py-2 text-sm font-medium text-white hover:bg-olive-800 disabled:opacity-50">
                    Add Review
                </button>
            </form>

            <div className="mt-4 space-y-3">
                {bookReviews.length === 0 && (
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        No reviews yet.
                    </p>
                )}

                {bookReviews.map((item) => (
                    <div
                        key={item.id}
                        className="rounded-lg bg-olive-50 p-3 dark:bg-slate-800">
                        {editingId === item.id ? (
                            <form onSubmit={handleUpdate} className="space-y-2">
                                <select
                                    value={editRating}
                                    onChange={(event) =>
                                        setEditRating(event.target.value)
                                    }
                                    className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-900 dark:text-white">
                                    {[5, 4, 3, 2, 1].map((value) => (
                                        <option key={value} value={value}>
                                            {value} / 5 Stars
                                        </option>
                                    ))}
                                </select>

                                <textarea
                                    value={editReview}
                                    onChange={(event) =>
                                        setEditReview(event.target.value)
                                    }
                                    rows={3}
                                    className="w-full rounded-lg border border-gray-300 bg-white p-2 text-sm dark:border-slate-600 dark:bg-slate-900 dark:text-white"/>

                                <div className="flex gap-2">
                                    <button
                                        type="submit"
                                        className="rounded-lg bg-olive-700 px-3 py-1.5 text-xs text-white">
                                        Save
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setEditingId(null)}
                                        className="rounded-lg bg-gray-200 px-3 py-1.5 text-xs text-gray-700 dark:bg-slate-700 dark:text-white">
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <>
                                <div className="flex items-center gap-1">
                                    {Array.from({ length: item.rating }).map((_, index) => (
                                        <Star
                                            key={index}
                                            size={15}
                                            className="fill-yellow-400 text-yellow-500"
                                        />
                                    ))}
                                </div>

                                <p className="mt-2 whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-200">
                                    {item.review}
                                </p>

                                <p className="mt-2 text-xs text-gray-400">
                                    Updated: {new Date(item.updatedAt).toLocaleDateString()}
                                </p>

                                <div className="mt-2 flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEditingId(item.id);
                                            setEditRating(String(item.rating));
                                            setEditReview(item.review);
                                        }}
                                        className="text-xs font-medium text-olive-700 hover:underline dark:text-olive-300">
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (window.confirm("Delete this review?")) {
                                                onDelete(item.id);
                                            }
                                        }} className="text-xs font-medium text-red-600 hover:underline">
                                        Delete
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}