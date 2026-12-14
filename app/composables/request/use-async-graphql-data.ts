import { request } from "graphql-request";
import type { TGQLOptions } from "~/types/use-graphql.types";

export const useAsyncGraphqlData = <TData = unknown>(
  options: TGQLOptions<TData>,
) => {
  const { $$ } = useNuxtApp();
  const {
    apiUrl,
    endpoint: { graphql: graphqlEndpoint },
  } = useRuntimeConfig().public;

  const url = [apiUrl, graphqlEndpoint]
    .map((val) => $$.trim(val, "/"))
    .join("/");

  return useAsyncData(
    options.key,
    (_nuxtApp, { signal }) =>
      request({
        signal,
        requestHeaders: <HeadersInit>{},
        ...options,
        url,
      }),
    {
      server: true,
      lazy: true,
      ...(<any>options),
    },
  );
};
