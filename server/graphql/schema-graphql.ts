export const typeDefs = `
  schema {
    query: Query
    mutation: Mutation
  }

  scalar JsonData

  type Query {
    status: JsonData!
  }

  type Mutation {
    demo(data: JsonData): JsonData!
  }
`;
