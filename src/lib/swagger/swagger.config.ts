import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",

    info: {
      title: "Social Media App API",
      version: "1.0.0",
      description: "RESTful API documentation for the Social Media Application.",
    },

    servers: [
      {
        url: "http://localhost:3000/api",
        description: "Local Development Server",
      },
    ],

    components: {
      securitySchemes: {},
    },
  },

  apis: ["./src/app/**/*.ts"],
};

export const swaggerSpec = swaggerJsdoc(options);
