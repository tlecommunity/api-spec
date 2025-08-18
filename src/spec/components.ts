export const components = {
  securitySchemes: {
    tokenHttpAuthentication: {
      type: 'apiKey',
      description: 'Prefix the session ID with \"Token\" to indicate the custom authorization type',
      in: 'header',
      name: 'Authorization',
    },
  },

  schemas: {
    body_status: {
      type: 'object',
      properties: {
        id: { type: 'number' },
        x: { type: 'number' },
        y: { type: 'number' },
        star_id: { type: 'number' },
        star_name: { type: 'string' },
        orbit: { type: 'number' },
        type: { type: 'string' }, // TODO: this can probably be an enum
        name: { type: 'string' },
        image: { type: 'string' },
        size: { type: 'number' },
        water: { type: 'number' },
        ore: {
          type: 'object',
          properties: {
            anthracite: { type: 'integer' },
            bauxite: { type: 'integer' },
            beryl: { type: 'integer' },
            chalcopyrite: { type: 'integer' },
            chromite: { type: 'integer' },
            fluorite: { type: 'integer' },
            galena: { type: 'integer' },
            goethite: { type: 'integer' },
            gold: { type: 'integer' },
            gypsum: { type: 'integer' },
            halite: { type: 'integer' },
            kerogen: { type: 'integer' },
            magnetite: { type: 'integer' },
            methane: { type: 'integer' },
            monazite: { type: 'integer' },
            rutile: { type: 'integer' },
            sulfur: { type: 'integer' },
            trona: { type: 'integer' },
            uraninite: { type: 'integer' },
            zircon: { type: 'integer' },
          },
          required: [
            'anthracite',
            'bauxite',
            'beryl',
            'chalcopyrite',
            'chromite',
            'fluorite',
            'galena',
            'goethite',
            'gold',
            'gypsum',
            'halite',
            'kerogen',
            'magnetite',
            'methane',
            'monazite',
            'rutile',
            'sulfur',
            'trona',
            'uraninite',
            'zircon',
          ],
        },
        empire: {
          type: 'object',
          properties: {
            id: { type: 'number' },
            name: { type: 'string' },
            alignment: { type: 'string', enum: ['ally', 'self', 'hostile'] },
            is_isolationist: { type: 'integer', enum: [1, 0] },
          },
          required: ['id', 'name', 'alignment', 'is_isolationist'],
        },
        station: {
          type: 'object',
          properties: {
            id: { type: 'number' },
            x: { type: 'number' },
            y: { type: 'number' },
            name: { type: 'string' },
          },
          required: ['id', 'x', 'y', 'name'],
        },
      },
      required: [
        'id',
        'x',
        'y',
        'star_id',
        'star_name',
        'orbit',
        'type',
        'name',
        'image',
        'size',
        'water',
        'ore',
      ],
    },

    empire_status: {
      type: 'object',
      properties: {
        essentia: { type: 'integer' },
        colonies: {
          type: 'object',
          properties: { '467647': { type: 'string' } },
          required: ['467647'],
        },
        rpc_count: { type: 'integer' },
        is_isolationist: { type: 'integer' },
        id: { type: 'integer' },
        planets: {
          type: 'object',
          properties: { '467647': { type: 'string' } },
          required: ['467647'],
        },
        has_new_messages: { type: 'integer' },
        name: { type: 'string' },
        home_planet_id: { type: 'integer' },
        insurrect_value: { type: 'integer' },
        status_message: { type: 'string' },
        self_destruct_active: { type: 'integer' },
        next_colony_srcs: { type: 'integer' },
        stations: { type: 'object' },
        self_destruct_date: { type: 'string' },
        next_colony_cost: { type: 'integer' },
        latest_message_id: { type: 'integer' },
        bodies: {
          type: 'object',
          properties: {
            colonies: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  empire_name: { type: 'string' },
                  x: { type: 'integer' },
                  name: { type: 'string' },
                  empire_id: { type: 'integer' },
                  star_id: { type: 'integer' },
                  star_name: { type: 'string' },
                  y: { type: 'integer' },
                  id: { type: 'integer' },
                  orbit: { type: 'integer' },
                  zone: { type: 'string' },
                },
                required: [
                  'empire_name',
                  'x',
                  'name',
                  'empire_id',
                  'star_id',
                  'star_name',
                  'y',
                  'id',
                  'orbit',
                  'zone',
                ],
              },
            },
          },
          required: ['colonies'],
        },
        next_station_cost: { type: 'integer' },
        tech_level: { type: 'integer' },
      },
      required: [
        'essentia',
        'colonies',
        'rpc_count',
        'is_isolationist',
        'id',
        'planets',
        'has_new_messages',
        'name',
        'home_planet_id',
        'insurrect_value',
        'status_message',
        'self_destruct_active',
        'next_colony_srcs',
        'stations',
        'self_destruct_date',
        'next_colony_cost',
        'latest_message_id',
        'bodies',
        'next_station_cost',
        'tech_level',
      ],
    },

    rpc_error: {
      type: 'object',
      required: ['id', 'jsonrpc', 'error'],
      properties: {
        id: { type: 'number' },
        jsonrpc: { type: 'string' },
        error: {
          type: 'object',
          required: ['code', 'message'],
          properties: {
            code: {
              type: 'integer',
              enum: [
                1000, // Name not available.
                1001, // Invalid password.
                1002, // Object does not exist.
                1003, // Too much information.
                1004, // Password incorrect.
                1005, // Contains invalid characters.
                1006, // Session expired.
                1007, // Overspend.
                1008, // Underspend.
                1009, // Invalid range.
                1010, // Insufficient privileges.
                1011, // Not enough resources in storage.
                1012, // Not enough resources in production.
                1013, // Missing prerequisites.
                1014, // Captcha not valid.
                1015, // Restricted for sitter logins.
                1016, // Needs to solve a captcha.
                1017, // Pending Parliamentary Vote
                1018, // Already Voted
                1100, // Empire not founded.
                1101, // Empire not founded, and you tried to create it, but had the wrong password.
                1200, // Game Over.
              ],
            },
            message: { type: 'string' },
            data: { type: 'object' },
          },
        },
      },
    },

    server_status: {
      type: 'object',
      properties: {
        version: { type: 'number' },
        time: { type: 'string' },
        star_map_size: {
          type: 'object',
          properties: {
            y: { type: 'array', items: { type: 'integer' } },
            x: { type: 'array', items: { type: 'integer' } },
          },
          required: ['y', 'x'],
        },
        rpc_limit: { type: 'integer' },
      },
      required: ['version', 'time', 'star_map_size', 'rpc_limit'],
    },
  },
};
