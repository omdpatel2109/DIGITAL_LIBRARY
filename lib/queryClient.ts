import { QueryClient } from "@tanstack/react-query";

const queryClient = new QueryClient({
    defaultOptions: {
        //A query is used to fetch data from an API - it use queryKey/queryFn
        queries: {
            staleTime: 5 * 60 * 1000, // cache the data for 5 min - if route back on the page within 5 min then show the cached data without an api request
            gcTime: 10 * 60 * 1000, // if leave the page then data will cache for 10 mins after the data deleted
            retry: 1, // If the API request fails, try one more time
            refetchOnWindowFocus: false, // when change the browser tab not automatically refetch
        },
    },
});

export default queryClient;