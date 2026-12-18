"use client";

import { useState } from "react";
import type { ReadingNote } from "@/features/tracker/types/trackerType";

interface ReadingNotesProps {
    bookId: string;
    notes: ReadingNote[];
    onAdd: (bookId: string, content: string) => void;
    onUpdate: (noteId: string, content: string) => void;
    onDelete: (noteId: string) => void;
}

export default function ReadingNotes({
    bookId,
    notes,
    onAdd,
    onUpdate,
    onDelete,
}: ReadingNotesProps) {
    const [content, setContent] = useState("");
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editContent, setEditContent] = useState("");

    const bookNotes = notes.filter((note) => note.bookId === bookId);

    const handleAdd = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!content.trim()) {
            return;
        }

        onAdd(bookId, content.trim());
        setContent("");
    };

    const handleUpdate = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!editingId || !editContent.trim()) {
            return;
        }

        onUpdate(editingId, editContent.trim());
        setEditingId(null);
        setEditContent("");
    };

    return (
        <section className="mt-5 border-t border-olive-100 pt-4 dark:border-slate-700">
            <h3 className="font-semibold text-olive-800 dark:text-white">
                Reading Notes
            </h3>

            <form onSubmit={handleAdd} className="mt-3 space-y-2">
                <textarea
                    value={content}
                    onChange={(event) => setContent(event.target.value)}
                    placeholder="Write your reading notes..."
                    rows={3}
                    className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm outline-none focus:border-olive-600 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                />

                <button
                    type="submit"
                    disabled={!content.trim()}
                    className="rounded-lg bg-olive-700 px-4 py-2 text-sm font-medium text-white hover:bg-olive-800 disabled:opacity-50"
                >
                    Add Note
                </button>
            </form>

            <div className="mt-4 space-y-3">
                {bookNotes.length === 0 && (
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        No reading notes yet.
                    </p>
                )}

                {bookNotes.map((note) => (
                    <div
                        key={note.id}
                        className="rounded-lg bg-olive-50 p-3 dark:bg-slate-800"
                    >
                        {editingId === note.id ? (
                            <form onSubmit={handleUpdate} className="space-y-2">
                                <textarea
                                    value={editContent}
                                    onChange={(event) =>
                                        setEditContent(event.target.value)
                                    }
                                    rows={3}
                                    className="w-full rounded-lg border border-gray-300 bg-white p-2 text-sm dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                                />

                                <div className="flex gap-2">
                                    <button
                                        type="submit"
                                        className="rounded-lg bg-olive-700 px-3 py-1.5 text-xs text-white"
                                    >
                                        Save
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setEditingId(null)}
                                        className="rounded-lg bg-gray-200 px-3 py-1.5 text-xs text-gray-700 dark:bg-slate-700 dark:text-white"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <>
                                <p className="whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-200">
                                    {note.content}
                                </p>

                                <p className="mt-2 text-xs text-gray-400">
                                    Updated: {new Date(note.updatedAt).toLocaleDateString()}
                                </p>

                                <div className="mt-2 flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEditingId(note.id);
                                            setEditContent(note.content);
                                        }}
                                        className="text-xs font-medium text-olive-700 hover:underline dark:text-olive-300"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (window.confirm("Delete this note?")) {
                                                onDelete(note.id);
                                            }
                                        }}
                                        className="text-xs font-medium text-red-600 hover:underline"
                                    >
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