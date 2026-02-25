/** OpenAPI 3.0 spec for Mosque.API - exported as JSON for /openapi.json */
export const spec = {
  openapi: '3.0.3',
  info: {
    title: 'Mosque.API',
    description: 'Comprehensive Islamic Center Database & Prayer Times API. Enables mosque leaders to manage and update mosque information for integration into prayer apps, mosque finders, and other Islamic applications.',
    version: '0.1.0',
    contact: { url: 'https://mosque.api' },
    license: { name: 'MIT', url: 'https://opensource.org/licenses/MIT' }
  },
  servers: [{ url: 'https://api.mosque.api', description: 'Production' }, { url: 'http://localhost:3001', description: 'Local' }],
  tags: [
    { name: 'Mosques', description: 'Core mosque CRUD and listing' },
    { name: 'Search', description: 'Search and discovery' },
    { name: 'Prayer Times', description: 'Prayer and jamaat times' },
    { name: 'Events & Services', description: 'Events and programs' },
    { name: 'Imams', description: 'Imam and leadership' },
    { name: 'Capacity', description: 'Capacity and attendance' },
    { name: 'Reviews', description: 'Reviews and ratings' },
    { name: 'Facilities', description: 'Facilities and accessibility' },
    { name: 'Notifications', description: 'Subscribe and announcements' },
    { name: 'Donations', description: 'Donation info and financial' },
    { name: 'Media', description: 'Photos, videos, floor plan' },
    { name: 'Historical', description: 'History and architecture' },
    { name: 'Ramadan', description: 'Ramadan schedules and Taraweeh' },
    { name: 'Webhooks', description: 'Real-time webhook registration' },
    { name: 'Verification', description: 'Claim and verify mosque' }
  ],
  paths: {
    '/api/mosques': {
      get: {
        tags: ['Mosques'],
        summary: 'List mosques',
        parameters: [{ name: 'page', in: 'query', schema: { type: 'integer', default: 1 } }, { name: 'perPage', in: 'query', schema: { type: 'integer', default: 20 } }],
        responses: { 200: { description: 'Paginated list of mosques' } }
      },
      post: {
        tags: ['Mosques'],
        summary: 'Create mosque',
        security: [{ bearerAuth: [] }],
        requestBody: { content: { 'application/json': { schema: { $ref: '#/components/schemas/MosqueCreate' } } },
        responses: { 201: { description: 'Mosque created' } }
      }
    },
    '/api/mosques/{id}': {
      get: {
        tags: ['Mosques'],
        summary: 'Get mosque by ID',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Mosque details' } }
      },
      put: {
        tags: ['Mosques'],
        summary: 'Update mosque',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Updated' } }
      },
      delete: {
        tags: ['Mosques'],
        summary: 'Delete mosque',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 204: { description: 'Deleted' } }
      }
    },
    '/api/mosques/search': {
      get: {
        tags: ['Search'],
        summary: 'Search mosques',
        parameters: [
          { name: 'q', in: 'query', description: 'Search query (name, location)' },
          { name: 'city', in: 'query' },
          { name: 'country', in: 'query' }
        ],
        responses: { 200: { description: 'Search results' } }
      }
    },
    '/api/mosques/nearby': {
      get: {
        tags: ['Search'],
        summary: 'Find mosques near location',
        parameters: [
          { name: 'lat', in: 'query', required: true, schema: { type: 'number' } },
          { name: 'lng', in: 'query', required: true, schema: { type: 'number' } },
          { name: 'radius', in: 'query', schema: { type: 'number', default: 10 } }
        ],
        responses: { 200: { description: 'Nearby mosques' } }
      }
    },
    '/api/mosques/{id}/prayer-times': {
      get: {
        tags: ['Prayer Times'],
        summary: 'Get prayer times',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Prayer and jamaat times' } }
      },
      post: {
        tags: ['Prayer Times'],
        summary: 'Update prayer times',
        security: [{ bearerAuth: [] }],
        responses: { 201: { description: 'Updated' } }
      }
    },
    '/api/mosques/{id}/events': {
      get: { tags: ['Events & Services'], summary: 'Get events', parameters: [{ name: 'id', in: 'path', required: true }], responses: { 200: {} } },
      post: { tags: ['Events & Services'], summary: 'Create event', security: [{ bearerAuth: [] }], responses: { 201: {} } }
    },
    '/api/mosques/{id}/capacity': {
      get: { tags: ['Capacity'], summary: 'Get capacity', parameters: [{ name: 'id', in: 'path', required: true }], responses: { 200: {} } }
    },
    '/api/mosques/{id}/reviews': {
      get: { tags: ['Reviews'], summary: 'Get reviews', parameters: [{ name: 'id', in: 'path', required: true }], responses: { 200: {} } },
      post: { tags: ['Reviews'], summary: 'Submit review', security: [{ bearerAuth: [] }], responses: { 201: {} } }
    },
    '/api/mosques/{id}/facilities': {
      get: { tags: ['Facilities'], summary: 'Get facilities', parameters: [{ name: 'id', in: 'path', required: true }], responses: { 200: {} } }
    },
    '/api/mosques/{id}/subscribe': {
      post: { tags: ['Notifications'], summary: 'Subscribe to updates', responses: { 201: {} } },
      delete: { tags: ['Notifications'], summary: 'Unsubscribe', responses: { 204: {} } }
    },
    '/api/mosques/{id}/announcements': {
      get: { tags: ['Notifications'], summary: 'Get announcements', parameters: [{ name: 'id', in: 'path', required: true }], responses: { 200: {} } }
    },
    '/api/webhooks/register': {
      post: {
        tags: ['Webhooks'],
        summary: 'Register webhook',
        security: [{ bearerAuth: [] }],
        requestBody: { content: { 'application/json': { schema: { type: 'object', properties: { url: { type: 'string' }, events: { type: 'array', items: { type: 'string' } } } } } },
        responses: { 201: { description: 'Webhook registered' } }
      }
    },
    '/api/imams/{id}': {
      get: {
        tags: ['Imams'],
        summary: 'Get imam by ID',
        parameters: [{ name: 'id', in: 'path', required: true }],
        responses: { 200: { description: 'Imam profile' } }
      }
    }
  },
  components: {
    securitySchemes: {
      bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      apiKey: { type: 'apiKey', in: 'header', name: 'X-API-Key' }
    },
    schemas: {
      Mosque: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          address: { type: 'string' },
          city: { type: 'string' },
          country: { type: 'string' },
          latitude: { type: 'number' },
          longitude: { type: 'number' },
          timezone: { type: 'string' },
          capacity: { type: 'object' },
          verificationStatus: { type: 'string' }
        }
      },
      MosqueCreate: {
        type: 'object',
        required: ['name', 'address', 'city', 'country'],
        properties: {
          name: { type: 'string' },
          address: { type: 'string' },
          city: { type: 'string' },
          state: { type: 'string' },
          country: { type: 'string' },
          postalCode: { type: 'string' },
          latitude: { type: 'number' },
          longitude: { type: 'number' },
          timezone: { type: 'string' }
        }
      }
    }
  }
};
