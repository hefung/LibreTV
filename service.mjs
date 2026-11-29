import { compute } from '@prisma/composer-prisma-cloud';
import node from '@prisma/composer/node';
import { secretString } from '@prisma/composer/arktype';
import { type } from 'arktype';

export default compute({
  name: 'web',
  deps: {},
  build: node({
    module: import.meta.url,
    dir: './dist',
    entry: './server.mjs',
    dependencies: 'external',
  }),
  input: type({
    'password?': secretString(),
  }),
});
