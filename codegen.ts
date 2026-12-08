import type { CodegenConfig } from "@graphql-codegen/cli";
import { GQL_ENDPOINTS } from "./app/constants/endpoints";

const config = {
  schema: process.env.GRAPHQL_SCHEMA_PATH || GQL_ENDPOINTS,
  documents: ["app/**/*.{ts,tsx}"],
  ignoreNoDocuments: true,
  concurrency: 1,
  generates: {
    "./app/graphql/": {
      preset: "client",
      config: {
        documentMode: "string",
        useTypeImports: true,
      },
    },
    "./schema.graphql": {
      plugins: ["schema-ast"],
      config: {
        includeDirectives: true,
      },
    },
  },
} satisfies CodegenConfig & { concurrency: number };

export default config;
