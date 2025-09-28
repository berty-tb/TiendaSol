import express from 'express';
import 'dotenv/config';
import {startServer} from "./src/app/server.js";
import {connectToDB} from "./src/app/db.js";
import {buildAppContext} from "./src/app/context.js";

const app = express();
const PORT = process.env.PORT || 3000;
const PASSWORD_DB = process.env.PASSWORD_DB;
const DB_URI = "mongodb+srv://desarrollo-tienda-sol:" + PASSWORD_DB + "@cluster0.fbckdhe.mongodb.net/miBase?retryWrites=true&w=majority&appName=Cluster0";

(async () => {
  try {
    const DB_CLIENT = await connectToDB(DB_URI);
    const appContext = buildAppContext(DB_CLIENT);
    startServer(app, PORT, appContext);
  } catch (err) {
    console.error("Error arrancando la app:", err);
    process.exit(1);
  }
})();