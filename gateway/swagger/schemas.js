const axios = require('axios');

async function generateSwaggerSpec() {
  try {
    console.log(`Fetching Swagger JSON from: ${process.env.USER_SERVICE_URL}/swagger.json`);

    // Default fallback spec
    const defaultSpec = {
      openapi: '3.0.0',
      info: {
        title: 'API Gateway Documentation',
        version: '1.0.0',
        description: 'Centralized API documentation for all microservices',
      },
      paths: {},
    };

    let userServiceResponse;
    try {
      userServiceResponse = await axios.get(`${process.env.USER_SERVICE_URL}/swagger.json`, {
        timeout: 5000,
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });
    } catch (err) {
      console.error(`Failed to fetch User Service Swagger JSON: ${err.message}`);
      userServiceResponse = { data: defaultSpec };
    }

    let eventServiceResponse;
    try {
      eventServiceResponse = await axios.get(`${process.env.SYSTEM_SERVICE_URL}/swagger.json`, {
        timeout: 5000,
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });
    } catch (err) {
      console.error(`Failed to fetch Event Service Swagger JSON: ${err.message}`);
      eventServiceResponse = { data: defaultSpec };
    }

    console.log('Event Service Swagger Response Status:', eventServiceResponse.status);
    console.log('Event Service Swagger Response Data Keys:', Object.keys(eventServiceResponse.data || {}));

    let ticektServiceResponse;
    try {
      ticektServiceResponse = await axios.get(`${process.env.TICKET_SERVICE_URL}/swagger.json`, {
        timeout: 5000,
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });
    } catch (err) {
      console.error(`Failed to fetch ticekt Service Swagger JSON: ${err.message}`);
      ticektServiceResponse = { data: defaultSpec };
    }

    console.log('ticekt Service Swagger Response Status:', ticektServiceResponse.status);
    console.log('ticekt Service Swagger Response Data Keys:', Object.keys(ticektServiceResponse.data || {}));

    let feedbackServiceResponse;
    try {
      feedbackServiceResponse = await axios.get(`${process.env.FEEDBACK_SERVICE_URL}/swagger.json`, {
        timeout: 5000,
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });
    } catch (err) {
      console.error(`Failed to fetch ticekt Service Swagger JSON: ${err.message}`);
      feedbackServiceResponse = { data: defaultSpec };
    }


    let revenueServiceResponse;
    try {
      revenueServiceResponse = await axios.get(`${process.env.REVENUE_SERVICE_URL}/swagger.json`, {
        timeout: 5000,
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });
    } catch (err) {
      console.error(`Failed to fetch ticekt Service Swagger JSON: ${err.message}`);
      revenueServiceResponse = { data: defaultSpec };
    }


    const userData = userServiceResponse.data || {};
    if (!userData.openapi && !userData.swagger) {
      console.warn('User service response missing OpenAPI/Swagger version field');
      userData.openapi = '3.0.0';
    }

    if (!userData.info) {
      console.warn('User service response missing info object');
      userData.info = {
        title: 'User Service API',
        version: '1.0.0',
        description: 'User service endpoints'
      };
    }

    if (!userData.paths) {
      console.warn('User service response missing paths object');
      userData.paths = {};
    }

    const eventData = eventServiceResponse.data || {};
    if (!eventData.openapi && !eventData.swagger) {
      console.warn('Event service response missing OpenAPI/Swagger version field');
      eventData.openapi = '3.0.0';
    }

    if (!eventData.info) {
      console.warn('Event service response missing info object');
      eventData.info = {
        title: 'Event Service API',
        version: '1.0.0',
        description: 'Event service endpoints',
      };
    }

    if (!eventData.paths) {
      console.warn('Event service response missing paths object');
      eventData.paths = {};
    }

    const ticketData = ticektServiceResponse.data || {};
    if (!ticketData.openapi && !ticketData.swagger) {
      console.warn('Ticket service response missing OpenAPI/Swagger version field');
      eventData.openapi = '3.0.0';
    }

    if (!ticketData.info) {
      console.warn('Ticket service response missing info object');
      ticketData.info = {
        title: 'Ticket Service API',
        version: '1.0.0',
        description: 'Ticket service endpoints',
      };
    }

    if (!ticketData.paths) {
      console.warn('ticket service response missing paths object');
      ticketData.paths = {};
    }

    const feedbackData = feedbackServiceResponse.data || {};
    if (!feedbackData.openapi && !feedbackData.swagger) {
      console.warn('feedback service response missing OpenAPI/Swagger version field');
      eventData.openapi = '3.0.0';
    }

    if (!feedbackData.info) {
      console.warn('feedback service response missing info object');
      feedbackData.info = {
        title: 'Feedback Service API',
        version: '1.0.0',
        description: 'feedback service endpoints',
      };
    }

    if (!feedbackData.paths) {
      console.warn('feedvack service response missing paths object');
      feedbackData.paths = {};
    }

    const revenueData = revenueServiceResponse.data || {};
    if (!revenueData.openapi && !revenueData.swagger) {
      console.warn('revenue service response missing OpenAPI/Swagger version field');
      eventData.openapi = '3.0.0';
    }

    if (!revenueData.info) {
      console.warn('reveneue service response missing info object');
      revenueData.info = {
        title: 'Revenue Service API',
        version: '1.0.0',
        description: 'revenue service endpoints',
      };
    }

    if (!revenueData.paths) {
      console.warn('reveneue service response missing paths object');
      revenueData.paths = {};
    }

    // Function to adjust paths with prefix
    const adjustPaths = (spec, prefix) => {
      const adjustedSpec = {
        ...spec,
        paths: {},
        openapi: spec.openapi || '3.0.0' // Ensure OpenAPI version is set
      };

      // Adjust paths with prefix
      for (const [path, pathDef] of Object.entries(spec.paths || {})) {
        const adjustedPath = `${prefix}${path}`;
        adjustedSpec.paths[adjustedPath] = pathDef;
      }

      // Update servers
      adjustedSpec.servers = [
        { url: prefix, description: 'Gateway prefix for this service' },
        ...(spec.servers || [])
      ];

      return adjustedSpec;
    };

    const userSpecAdjusted = adjustPaths(userData, '/api');
    const eventSpecAdjusted = adjustPaths(eventData, '/events');
    const ticektSpecAdjusted = adjustPaths(ticketData, '/tickets');
    const feedbackSpecAdjusted = adjustPaths(feedbackData, '/feedback');
    const revenueSpecAdjusted = adjustPaths(revenueData, '/revenue');
    // Create the comprehensive gateway specification
    const swaggerDefinition = {
      openapi: '3.0.0',
      info: {
        title: 'API Gateway Documentation',
        version: '1.0.0',
        description: `
          Centralized API documentation for the microservices architecture.
          
          This gateway provides unified access to multiple services:
          - User Service: Authentication and user management
          - System Service: Event management
          - Feedback Service: User feedback
          - Ticket Service: Ticket management
          - Revenue Service: Revenue and wallet management
          
          Access individual service documentation:
          - [User Service](/api-docs/user)
          - [System Service](/api-docs/system)
          - [Feedback Service](/api-docs/feedback)
          - [Ticket Service](/api-docs/ticket)
          - [Revenue Service](/api-docs/revenue)
        `,
        termsOfService: 'http://example.com/terms/',
        contact: {
          name: 'API Support',
          url: 'http://www.example.com/support',
          email: 'support@example.com',
        },
        license: {
          name: 'Apache 2.0',
          url: 'https://www.apache.org/licenses/LICENSE-2.0.html',
        },
      },
      servers: [
        {
          url: process.env.GATEWAY_URL || 'http://localhost:4000',
          description: 'API Gateway (Development)'
        },
        {
          url: 'https://api.myapp.com',
          description: 'API Gateway (Production)'
        },
      ],
      components: {
        securitySchemes: {
          BearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
            description: 'JWT token obtained from login'
          },
          ApiKeyAuth: {
            type: 'apiKey',
            in: 'header',
            name: 'X-API-Key',
            description: 'API key for service access'
          },
        },
        responses: {
          UnauthorizedError: {
            description: 'Access token is missing or invalid',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    error: {
                      type: 'string',
                      example: 'Unauthorized',
                      description: 'Error message'
                    },
                    message: {
                      type: 'string',
                      example: 'Please provide a valid authentication token'
                    }
                  },
                  required: ['error']
                },
              },
            },
          },
          ValidationError: {
            description: 'Request validation failed',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    error: {
                      type: 'string',
                      example: 'Validation Error'
                    },
                    details: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          field: {
                            type: 'string',
                            description: 'Field that failed validation'
                          },
                          message: {
                            type: 'string',
                            description: 'Validation error message'
                          },
                        },
                        required: ['field', 'message']
                      },
                    },
                  },
                  required: ['error']
                },
              },
            },
          },
          NotFoundError: {
            description: 'Resource not found',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    error: {
                      type: 'string',
                      example: 'Not Found'
                    },
                    message: {
                      type: 'string',
                      example: 'The requested resource was not found'
                    }
                  },
                  required: ['error']
                }
              }
            }
          },
          ServerError: {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    error: {
                      type: 'string',
                      example: 'Internal Server Error'
                    },
                    message: {
                      type: 'string',
                      example: 'An unexpected error occurred'
                    }
                  },
                  required: ['error']
                }
              }
            }
          }
        },
        schemas: {
          // Add common schemas here
          ApiResponse: {
            type: 'object',
            properties: {
              success: {
                type: 'boolean',
                description: 'Indicates if the request was successful'
              },
              message: {
                type: 'string',
                description: 'Response message'
              },
              data: {
                type: 'object',
                description: 'Response data'
              }
            },
            required: ['success']
          }
        }
      },
      security: [
        { BearerAuth: [] }
      ],
      paths: {
        // Add gateway health check endpoint
        '/': {
          get: {
            tags: ['Gateway'],
            summary: 'Health check endpoint',
            description: 'Check if the API Gateway is healthy and running',
            security: [], // No auth required for health check
            responses: {
              '200': {
                description: 'Gateway is healthy',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        status: {
                          type: 'string',
                          example: 'OK'
                        },
                        message: {
                          type: 'string',
                          example: 'Gateway Service is Healthy'
                        },
                        timestamp: {
                          type: 'string',
                          format: 'date-time',
                          example: '2024-01-01T12:00:00.000Z'
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        },

        ...userSpecAdjusted.paths,
        ...eventSpecAdjusted.paths,
        ...ticektSpecAdjusted.paths,
        ...feedbackSpecAdjusted.paths,
        ...revenueSpecAdjusted.paths
      },

    };

       return swaggerDefinition;

  } catch (error) {
    console.error('Error generating Swagger spec:', error.message);
    console.error('Stack trace:', error.stack);

    // Return a valid fallback specification
    return {
      openapi: '3.0.0',
      info: {
        title: 'API Gateway Documentation',
        version: '1.0.0',
        description: 'Failed to load complete specification. Please check service connectivity.',
      },
      servers: [
        {
          url: process.env.GATEWAY_URL || 'http://localhost:4000',
          description: 'API Gateway'
        }
      ],
      paths: {
        '/': {
          get: {
            tags: ['Gateway'],
            summary: 'Health check endpoint',
            description: 'Check if the API Gateway is healthy and running',
            security: [],
            responses: {
              '200': {
                description: 'Gateway is healthy',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        status: { type: 'string' },
                        message: { type: 'string' },
                        timestamp: { type: 'string' }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      components: {
        securitySchemes: {
          BearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT'
          }
        }
      }
    };
  }
}

module.exports = generateSwaggerSpec;