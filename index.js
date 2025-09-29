import express from 'express';
import 'dotenv/config';
import {startServer} from './src/app/server.js';
import {connectToDB} from './src/app/db.js';
import {buildAppContext} from './src/app/context.js';

const app = express();
const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await connectToDB();  // Conecta Mongoose
    const appContext = buildAppContext(); // Ya no necesitamos DB_CLIENT
    startServer(app, PORT, appContext);
  } catch (err) {
    console.error("Error arrancando la app:", err);
    process.exit(1);
  }
})();
