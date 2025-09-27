import express from 'express';
import {pedidosRouter} from './Routes/PedidosRoutes.js';

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200);
})

app.use("pedidos", pedidosRouter);

export default app;