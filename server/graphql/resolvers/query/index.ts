import { resolveQStatus } from "#server/graphql/resolvers/query/status.resolver";
import { resolveQTest } from "#server/graphql/resolvers/query/test.resolver";

export const Query = {
  status: resolveQStatus,
  test: resolveQTest,
};
