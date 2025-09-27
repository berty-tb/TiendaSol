import express from 'express';
import PedidosController from '../Controllers/PedidosController';

const router = express.Router();

router.post('', PedidosController.crearPedido());
