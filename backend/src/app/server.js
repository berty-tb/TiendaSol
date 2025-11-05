import bodyParser from "body-parser";
import {configureRoutes} from "./routes.js";

export const startServer = (app, port, appContext) => {
    app.use(bodyParser.json());

    app.get("/healthCheck", (req, res) => {
        res.status(200).send("OK");
    }); 

    configureRoutes(app, appContext);

    app.listen(port, () => {
        console.log(`Servidor corriendo en puerto ${port}`);
    });
};