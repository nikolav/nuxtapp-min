import { resolveQStatus } from "#server/graphql/resolvers/query/status.resolver";

export const Query = {
  status: resolveQStatus,
};
