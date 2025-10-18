import { ApolloServer, gql } from 'apollo-server-express';
import express from 'express';

// GraphQL schema definition
const typeDefs = gql`
  type Book {
    id: Int
    title: String
    author: String
  }

  type Query {
    books: [Book]
  }
`;

const books = [
  { id: 1, title: 'The Awakening', author: 'Kate Chopin' },
  { id: 2, title: 'City of Glass', author: 'Paul Auster' },
  // ... other books
];

// Resolvers define the technique for fetching the types defined in the schema
const resolvers = {
  Query: {
    books: () => books,
  },
};

const app = express();
const server = new ApolloServer({ typeDefs, resolvers });

server.applyMiddleware({ app });

app.listen({ port: 4000 }, () => {
  console.log(`Server ready at http://localhost:4000${server.graphqlPath}`);
});