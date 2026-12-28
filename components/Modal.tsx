"use client";
import type { ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
}

export default function Modal({isOpen, onClose, title, children}: ModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
                onClose();
            }
        }}>
            <div role="dialog" aria-modal="true"
                aria-labelledby="modal-title"
                className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl dark:bg-slate-800">
                <div className="mb-5 flex items-center justify-between">
                    <h2 id="modal-title"
                        className="text-xl font-semibold text-primary dark:text-olive-200">
                        {title}
                    </h2>

                    <button type="button" onClick={onClose}
                        aria-label="Close modal"
                        className="rounded-md p-1 text-olive-500 hover:bg-olive-200 hover:text-primary cursor-pointer dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white">
                        <X size={20} />
                    </button>
                </div>

                {children}
            </div>
        </div>
    );
}