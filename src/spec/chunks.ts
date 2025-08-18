// Functions for reusing bits within this API spec.
// Note that stuff in here is going outside the Open API recommendations to try to make this whole
// API spec to try to write and understand. Ultimately a full JSON file is output at the end but we use these functions
// to simplify generation of that result.

export const security = () => {
  return { security: [{ tokenHttpAuthentication: [] }] };
};

export const jsonContent = (data: object = {}) => {
  return { content: { 'application/json': { ...data } } };
};

export const requestBodySchema = (schema: object) => {
  return { requestBody: { ...jsonContent({ schema }) } };
};

export const response200 = (description: string, resultSchema: object) => {
  return {
    '200': {
      description,
      ...jsonContent({
        schema: {
          type: 'object',
          properties: { id: { type: 'number' }, jsonrpc: { type: 'string' }, result: resultSchema },
        },
      }),
    },
  };
};

export const response500 = () => {
  return {
    '500': {
      description: 'RPC Error',
      content: { 'application/json': { schema: { $ref: '#/components/schemas/rpc_error' } } },
    },
  };
};

export const statusSchema = () => {
  return {
    type: 'object',
    properties: {
      server: { $ref: '#/components/schemas/server_status' },
      empire: { $ref: '#/components/schemas/empire_status' },
      body: { $ref: '#/components/schemas/body_status' },
    },
    required: ['server'],
  };
};
