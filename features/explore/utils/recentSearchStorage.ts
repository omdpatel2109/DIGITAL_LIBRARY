const RECENT_SEARCHES_KEY = "booknest-recent-searches";
const MAX_RECENT_SEARCHES = 5;

// Get recent searches
export function getRecentSearches(): string[] {
    if (typeof window === "undefined") return [];

    try{
        const stored = localStorage.getItem(RECENT_SEARCHES_KEY);
        return stored ? JSON.parse(stored) : [];
    }catch{
        return [];
    }
}

// Save a search
export function saveRecentSearch(search: string): string[] {
    const trimmedSearch = search.trim();

    if (!trimmedSearch) return getRecentSearches();

    const updatedSearches = [trimmedSearch,
        ...getRecentSearches().filter(
            (item) => item.toLowerCase() !== trimmedSearch.toLowerCase()
        ),
    ].slice(0, MAX_RECENT_SEARCHES);

    localStorage.setItem( RECENT_SEARCHES_KEY, JSON.stringify(updatedSearches));
    return updatedSearches;
}

// Clear search history
export function clearRecentSearches(): void {
    localStorage.removeItem(RECENT_SEARCHES_KEY);
}
