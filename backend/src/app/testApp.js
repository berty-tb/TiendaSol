import express from 'express';
import bodyParser from 'body-parser';
import { configureRoutes } from './routes.js';
import { buildAppContext } from './context.js';

export const createTestApp = () => {
    const app = express();
    app.use(bodyParser.json());
    
    app.get("/healthCheck", (req, res) => {
        res.status(200).send("OK");
    });
    
    const appContext = buildAppContext();
    
    // Usar las mismas rutas que en producción (sin prefijo /api/v1)
    configureRoutes(app, appContext);
    
    return app;
};

export const app = createTestApp();
