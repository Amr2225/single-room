import { QueryClient, isServer } from "@tanstack/react-query";


function makeQueryClient() {
    return new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 1000 * 60, // 1 minute
                throwOnError: true,
            },
        },
    });
}

let borswerQueryClient: QueryClient | undefined = undefined;

export function getQueryClient() {
    if (isServer) return makeQueryClient();
    else {
        if (!borswerQueryClient) borswerQueryClient = makeQueryClient();
        return borswerQueryClient;
    }
}