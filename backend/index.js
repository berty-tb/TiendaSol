import express from 'express';
import 'dotenv/config';
import {startServer} from './src/app/server.js';
import {connectToDB} from './src/app/db/db.js';
import {initIndexes} from './src/app/db/init-indexes.js';
import {buildAppContext} from './src/app/context.js';
import {specs, swaggerUi} from './src/docs/config.js';
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

const rawOrigins = process.env.FRONTEND_ORIGIN || 'http://localhost:3000';
const allowedOrigins = rawOrigins.split(',').map(s => s.trim());

app.use(cors({
  origin: function(origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1) {
      return callback(null, true);
    } else {
      return callback(new Error('CORS policy: Origin not allowed'), false);
    }
  },
  credentials: true,
}));

app.use(express.json());

// lo tengo que poner aca tambien aunque este en las rutas por compatibilidad para el deploy
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

(async () => {
  try {
    await connectToDB();
    await initIndexes();

    // monta la interfaz de swagger en /api-docs
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
      explorer: true, // habilita el buscador de endpoints,para cuando tengamos mas
      customSiteTitle: "tienda sol api docs", // titulo de la pagina
      swaggerOptions: {
        persistAuthorization: true, // recuerda el token de autenticacion
        displayRequestDuration: true, // muestra cuanto tardo cada request
        tryItOutEnabled: true // habilita el boton de try it out en la ui
      }
    }));

    // endpoint para obtener el json crudo de la especificacio del swagger
    app.get('/api-docs.json', (req, res) => {
      res.setHeader('Content-Type', 'application/json');
      res.send(specs);
    });

    const appContext = buildAppContext();
    startServer(app, PORT, appContext);

    //console.log(`documentacion swagger: http://localhost:${PORT}/api-docs`);
    //console.log(`spec json: http://localhost:${PORT}/api-docs.json`);
  } catch (err) {
    console.error("Error arrancando la app:", err);
    process.exit(1);
  }
})();
