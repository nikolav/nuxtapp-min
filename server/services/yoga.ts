import { createYoga, createSchema } from "graphql-yoga";

import { typeDefs } from "#server/graphql/schema-graphql";
import { Query, Mutation } from "#server/graphql/resolvers";

export const yoga = createYoga({
  schema: createSchema({
    typeDefs,
    resolvers: {
      Mutation,
      Query,
    },
  }),
  graphiql: false,
});
