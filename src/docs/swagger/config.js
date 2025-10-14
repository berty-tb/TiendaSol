import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import yaml from 'js-yaml';

//armo el path al dir este
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// cargo el components yaml
const componentsPath = join(__dirname, 'components.yaml');
const componentsYaml = readFileSync(componentsPath, 'utf8');
const componentsDoc = yaml.load(componentsYaml);

const options = {
  definition: { //metadatos de la api
    openapi: '3.0.0',
    info: {
      title: 'Tienda Sol API',
      version: '1.0.0',
      description: `
## API REST para plataforma de comercio electronico

### Endpoints documentados:
- **GET /productos/vendedor/:vendedorId** - Listar los productos de un vendedor en particular, con la posibilidad de aplicar filtros
      ` //se podria agregar mas endpoints aca
    },
    servers: [
      {
        url: 'http://localhost:4000',
        description: 'servidor de desarrollo'
      }
    ],
    components: componentsDoc.components
  },
  apis: [ //le digo al generador de documentacion dobde encintrar kas definiciones de las rutas api (uso anotaciones de JSDOC)
    './src/Controller/*.js',
    './src/Routes/*.js'
  ],
};

//escanea los documentos de apis, parsea los comentarios JSDoc, combina con la definicion y genera la docu
const specs = swaggerJsdoc(options);

export { specs, swaggerUi };