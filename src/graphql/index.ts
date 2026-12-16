import { createHandler } from "graphql-http/lib/use/express";
import { GraphQLBoolean, GraphQLNonNull, GraphQLObjectType, GraphQLSchema, GraphQLString } from "graphql/type";
import { GQLUserType } from "../app/user/graphql/user.type.js";
import { UserResolver } from "../app/user/graphql/user.resolver.js";
import { addPostResolver } from "../app/post/graphql/post.resolver.js";
import { GQLPostResponse } from "../app/post/graphql/post.type.js";

const query = new GraphQLObjectType({
  name: "RootQuery",
  fields: {
    user: {
      type: GQLUserType,
      args: { id: { type: GraphQLString } },
      resolve: UserResolver,
    },
  },
});

const mutation = new GraphQLObjectType({
  name: "RootMutation",
  fields: {
    addPost: {
      resolve: addPostResolver,
      args: { content: { type: new GraphQLNonNull(GraphQLString) }, allowsComments: { type: GraphQLBoolean } },
      type: GQLPostResponse,
    },
    updatePost: {
      resolve: () => {},
      args: {},
      type: GraphQLString,
    },
    deletePost: {
      resolve: () => {},
      args: {},
      type: GraphQLString,
    },
  },
});

const schema = new GraphQLSchema({
  query: query,
  mutation: mutation,
});

export const GQLHandler = createHandler({
  schema,
  context: (req, res) => {
    return {
      headers: req.headers,
      res,
    };
  },
});
