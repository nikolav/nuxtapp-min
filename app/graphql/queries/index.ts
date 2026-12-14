import { gql } from "graphql-request";

// status: JsonData!
export const Q_status = gql`
  query q_status {
    status
  }
`;

// test(data: JsonData): JsonData!
export const Q_test = gql`
  query q_test($data: JsonData) {
    test(data: $data)
  }
`;
