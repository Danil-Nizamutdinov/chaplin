import 'dotenv/config';
import 'tsconfig-paths/register.js';
import { toJsonSchema, toJsonSchemaDefs } from '@valibot/to-json-schema';
import yaml from 'js-yaml';
import path from 'path';
import { pathToFileURL } from 'url';
import { writeFileSync } from 'node:fs';
import fg from 'fast-glob';
import pkg from './package.json' with { type: 'json' };

export const registry = {
  schemas: {},
  routes: [],
};

function convertSchemas(value) {
  if (value?.kind === 'schema' && typeof value['~run'] === 'function') {
    return toJsonSchema(value, {
      target: 'openapi-3.0',
      typeMode: 'input',
    });
  }

  if (Array.isArray(value)) {
    return value.map(convertSchemas);
  }

  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, convertSchemas(item)]),
    );
  }

  return value;
}

async function generateOpenApi() {
  const files = await fg([
    'src/**/model/index.ts',
    '!**/node_modules/**',
  ]);

  for (const file of files) {
    try {
      const filePath = path.resolve(process.cwd(), file);
      const importedModule = await import(pathToFileURL(filePath));
      const myModule = importedModule.default || importedModule;

      if (myModule.schemas) {
        Object.entries(myModule.schemas).forEach(([name, schema]) => {
          registry.schemas[name] = schema;
        });
      }

      if (myModule.routes && Array.isArray(myModule.routes)) {
        myModule.routes.forEach((el) => {
          registry.routes.push(el);
        });
      }
    } catch (error) {
      console.log(`Error file ${file}:`, error);
    }
  }

  const document = {
    openapi: '3.0.3',
    info: {
      title: `${pkg.name} API`,
      version: pkg.version,
    },
    servers: [{ url: process.env.MAIN_URL }],
    components: {
      schemas: toJsonSchemaDefs(registry.schemas, {
        target: 'openapi-3.0',
        typeMode: 'input',
        overrideRef: ({ referenceId }) => `#/components/schemas/${referenceId}`,
      }),
      parameters: {},
    },
    paths: registry.routes.reduce((paths, route) => {
      const { method, path: routePath, ...config } = route;

      paths[routePath] = {
        ...paths[routePath],
        [method]: convertSchemas(config),
      };

      return paths;
    }, {}),
  };

  writeFileSync('openapi.yaml', yaml.dump(document));
  console.log('OpenAPI generated');
}

generateOpenApi().catch((err) => {
  console.log('OpenAPI generation failed:', err);
  process.exit(1);
});
