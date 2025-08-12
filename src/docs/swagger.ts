import swaggerJSDoc from 'swagger-jsdoc';

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Premier League App API',
    version: '1.0.0',
    description: 'API documentation for the Premier League App',
  },
  servers: [
    {
      url: 'https://api.premierleagueapp.com/v1',
      description: 'Production server'
    },
    {
      url: 'http://localhost:3000/v1',
      description: 'Development server'
    }
  ],
  components: {
    securitySchemes: {
      jwt: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      }
    }
  },
  security: [{ jwt: [] }],
};

const options = {
  swaggerDefinition,
  apis: ['./src/routes/*.js'],
};

export default swaggerJSDoc(options);