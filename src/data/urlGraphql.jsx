import { ApolloClient, InMemoryCache } from "@apollo/client";

export const client = new ApolloClient({
    uri: 'https://wp.fozaudiovisual.com.br/graphql',
    cache: new InMemoryCache()
});
