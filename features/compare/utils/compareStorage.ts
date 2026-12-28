import type { CompareBook } from "@/features/compare/types/compareType";
const COMPARE_STORAGE_KEY = "booknest-compare-books";

function notifyCompareUpdated() {
    window.dispatchEvent(new Event("booknest-compare-updated"));
}

// Get compared books
export function getCompareBooks(): CompareBook[] {
    if(typeof window === "undefined"){
        return [];
    }

    try{
        const storedBooks = localStorage.getItem(COMPARE_STORAGE_KEY);
        if(!storedBooks){
            return [];
        }
        const books: CompareBook[] = JSON.parse(storedBooks);
        return Array.isArray(books) ? books.slice(0, 4) : [];
    }catch(error){
        console.error("Failed to get comparison books:", error);
        return [];
    }
}

// Save compared books
export function saveCompareBooks(books: CompareBook[]) {
    if (typeof window === "undefined") return;

    localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(books));
    notifyCompareUpdated();
}