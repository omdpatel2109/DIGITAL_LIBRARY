
import type {
    BookSearchResponse,
    BookSearchType,
    BookSortOption,
} from "@/features/books/types/bookType";

// Grid or List view
export type ViewMode = "grid" | "list";

// Search and filter props
export interface ExploreFiltersProps {
    input: string;
    setInput: (value: string) => void;

    searchType: BookSearchType;
    setSearchType: (value: BookSearchType) => void;

    genre: string;
    setGenre: (value: string) => void;

    language: string;
    setLanguage: (value: string) => void;

    yearFrom: string;
    setYearFrom: (value: string) => void;

    yearTo: string;
    setYearTo: (value: string) => void;

    sort: BookSortOption;
    setSort: (value: BookSortOption) => void;

    viewMode: ViewMode;
    setViewMode: (value: ViewMode) => void;

    onSearch: (e: React.FormEvent<HTMLFormElement>) => void;
    onClearFilters: () => void;
}

// Recent searches props
export interface RecentSearchesProps {
    recentSearches: string[];
    onSelectSearch: (search: string) => void;
    onClearHistory: () => void;
}

// Books props
export interface ExploreBooksProps {
    data?: BookSearchResponse;
    isLoading: boolean;
    isFetching: boolean;
    isError: boolean;
    errorMessage: string;
    search: string;
    viewMode: ViewMode;
    page: number;
    totalPages: number;
    setPage: (page: number) => void;
}
