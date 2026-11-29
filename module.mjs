import { appRoot } from '@prisma/composer';
import { variable } from '@prisma/composer-prisma-cloud';
import service from './service.mjs';

export default appRoot('libretv', ({ provision }) => {
  const password = provision(variable.secret({ name: 'PASSWORD' })); // Login password for the site and its video proxy.
  provision(service, { input: { password } });
});
