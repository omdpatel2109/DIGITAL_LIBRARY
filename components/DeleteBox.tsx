"use client";

interface DeleteBoxProps {
    isOpen: boolean;
    itemName: string;
    onCancel: () => void;
    onConfirm: () => void;
}

export default function DeleteBox({isOpen, itemName, onCancel, onConfirm}: DeleteBoxProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl dark:bg-slate-900">
                <h2 className="text-lg font-semibold text-olive-800 dark:text-white">
                    Confirm Delete
                </h2>

                <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
                    Are you sure you want to delete this {itemName}?
                    This action cannot be undone.
                </p>

                <div className="mt-6 flex justify-end gap-3">
                    <button type="button" onClick={onCancel}
                        className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600 cursor-pointer">
                        Cancel
                    </button>

                    <button type="button" onClick={onConfirm}
                        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 cursor-pointer">
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}