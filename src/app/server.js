import bodyParser from "body-parser";
import {configureRoutes} from "./routes.js";
import {connectToDB} from "./db/db.js";
import {initIndexes} from "./db/init-indexes.js";

export const startServer = (app, port, appContext) => {
    app.use(bodyParser.json());

    app.get("/healthCheck", (req, res) => {
        res.status(200).send("OK");
    }); //Sugiero cambiarlo a /health pues "check" puede ser redundante teniendo un GET

    configureRoutes(app, appContext);

    app.listen(port, () => {
        console.log(`Servidor corriendo en puerto ${port}`);
    });
};