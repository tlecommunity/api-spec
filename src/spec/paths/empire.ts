import { requestBodySchema, response200, response500, security, statusSchema } from '../chunks';

export const empire = {
  '/v2/empire/login': {
    post: {
      responses: {
        ...response200('Returns a session ID with empire and server status', {
          type: 'object',
          properties: { session_id: { type: 'string' }, status: statusSchema() },
          required: ['session_id', 'status'],
        }),
        ...response500(),
      },

      ...requestBodySchema({
        type: 'object',
        required: ['empire_name', 'password', 'api_key'],
        properties: {
          empire_name: { type: 'string' },
          password: { type: 'password' },
          api_key: { type: 'string' },
        },
      }),
    },
  },

  '/v2/empire/view_boosts': {
    post: {
      ...security(),

      responses: {
        ...response200('Shows the dates boosts have expired or will expire', {
          type: 'object',
          properties: {
            boosts: {
              type: 'object',
              properties: {
                spy_training: { type: 'string' },
                ore: { type: 'string' },
                water: { type: 'string' },
                storage: { type: 'string' },
                food: { type: 'string' },
                happiness: { type: 'string' },
                building: { type: 'string' },
                energy: { type: 'string' },
              },
              required: [
                'spy_training',
                'ore',
                'water',
                'storage',
                'food',
                'happiness',
                'building',
                'energy',
              ],
            },
            status: statusSchema(),
          },
          required: ['boosts', 'status'],
        }),
        ...response500(),
      },
    },
  },

  '/v2/empire/view_public_profile': {
    post: {
      ...security(),

      responses: {
        ...response200('Provides a list of data that is publicly known about this empire', {
          type: 'object',
          properties: {
            profile: {
              type: 'object',
              properties: {
                city: { type: 'string' },
                description: { type: 'string' },
                medals: {
                  type: 'object',
                  properties: {
                    '{medal_id}': {
                      type: 'object',
                      properties: {
                        date: { type: 'string' },
                        times_earned: { type: 'integer' },
                        name: { type: 'string' },
                        image: { type: 'string' },
                      },
                      required: ['date', 'times_earned', 'name', 'image'],
                    },
                  },
                },
                player_name: { type: 'string' },
                id: { type: 'integer' },
                skype: { type: 'string' },
                name: { type: 'string' },
                species: { type: 'string' },
                country: { type: 'string' },
                date_founded: { type: 'string' },
                known_colonies: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      type: { type: 'string' },
                      id: { type: 'integer' },
                      star_name: { type: 'string' },
                      ore: {
                        type: 'object',
                        properties: {
                          methane: { type: 'integer' },
                          fluorite: { type: 'integer' },
                          beryl: { type: 'integer' },
                          goethite: { type: 'integer' },
                          gold: { type: 'integer' },
                          chalcopyrite: { type: 'integer' },
                          anthracite: { type: 'integer' },
                          bauxite: { type: 'integer' },
                          galena: { type: 'integer' },
                          monazite: { type: 'integer' },
                          trona: { type: 'integer' },
                          halite: { type: 'integer' },
                          uraninite: { type: 'integer' },
                          zircon: { type: 'integer' },
                          chromite: { type: 'integer' },
                          kerogen: { type: 'integer' },
                          rutile: { type: 'integer' },
                          magnetite: { type: 'integer' },
                          sulfur: { type: 'integer' },
                          gypsum: { type: 'integer' },
                        },
                        required: [
                          'methane',
                          'fluorite',
                          'beryl',
                          'goethite',
                          'gold',
                          'chalcopyrite',
                          'anthracite',
                          'bauxite',
                          'galena',
                          'monazite',
                          'trona',
                          'halite',
                          'uraninite',
                          'zircon',
                          'chromite',
                          'kerogen',
                          'rutile',
                          'magnetite',
                          'sulfur',
                          'gypsum',
                        ],
                      },
                      homeworld: { type: 'integer' },
                      x: { type: 'integer' },
                      size: { type: 'integer' },
                      star_id: { type: 'integer' },
                      name: { type: 'string' },
                      empire: {
                        type: 'object',
                        properties: {
                          name: { type: 'string' },
                          is_isolationist: { type: 'integer' },
                          id: { type: 'integer' },
                          alignment: { type: 'string' },
                        },
                        required: ['name', 'is_isolationist', 'id', 'alignment'],
                      },
                      orbit: { type: 'integer' },
                      zone: { type: 'string' },
                      y: { type: 'integer' },
                      image: { type: 'string' },
                      notes: { type: 'string' },
                      water: { type: 'integer' },
                    },
                    required: [
                      'type',
                      'id',
                      'star_name',
                      'homeworld',
                      'x',
                      'size',
                      'star_id',
                      'name',
                      'orbit',
                      'zone',
                      'y',
                      'image',
                      'notes',
                      'water',
                    ],
                  },
                },
                status_message: { type: 'string' },
                last_login: { type: 'string' },
                colony_count: { type: 'integer' },
              },
              required: [
                'city',
                'description',
                'medals',
                'player_name',
                'id',
                'skype',
                'name',
                'species',
                'country',
                'date_founded',
                'known_colonies',
                'status_message',
                'last_login',
                'colony_count',
              ],
            },
            status: statusSchema(),
          },
          required: ['profile', 'status'],
        }),
        ...response500(),
      },

      ...requestBodySchema({
        type: 'object',
        required: ['empire_id'],
        properties: { empire_id: { type: 'number' } },
      }),
    },
  },
};
