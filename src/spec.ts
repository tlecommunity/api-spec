import { paths } from './spec/paths';
import { components } from './spec/components';

export const spec = {
  openapi: '3.1.0',

  info: {
    title: 'TLE',
    version: '1.0.0',
    description: `
Open API specification for The Lacuna Expanse. Note that this spec applies not to the original API
but a new layout of the api which is available on the \`/v2\` subpath of whatever server you are calling.

For further context please see the [original API documentation](https://lacuna.ocean74.net/api/).

At present this spec is only intended to be used with the TLE Community codebase. If you are not Natalie Rose and are
wondering how to get this working on your own server please contact \`natalie@omg.lol\`
    `.trim(),
  },

  servers: [{ url: 'https://lacuna.ocean74.net' }],

  paths,
  components,
};
