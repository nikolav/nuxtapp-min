import type { MaybeRefOrGetter } from "vue";
import type { RequestExtendedOptions } from "graphql-request";

import type { AsyncDataOptions } from "#app";

export type TGQLOptions<TData = unknown, TKey = MaybeRefOrGetter<string>> = {
  key: TKey;
} & Omit<RequestExtendedOptions, "url"> &
  AsyncDataOptions<TData>;
