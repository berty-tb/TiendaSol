import { setupTestDB, teardownTestDB, clearTestDB } from "../setup/testMemoryServer.js";
import request from 'supertest';
import {buildAppContext} from "../../src/app/context";
import {configureRoutes} from "../../src/app/routes";
import express from 'express';

describe('flujo general integrationTest',() => {
  let app;
  let vendedorId, compradorId, vendedorToken, compradorToken, globalProductoId, globalDireccionEntregaId;

  beforeAll(async()=>{
    await setupTestDB();
  });

  afterAll(async()=>{
    await teardownTestDB();
  });

  beforeEach(async()=> {
    await clearTestDB();

    let vendedorData = {
      nombre: 'testVendedor',
      email: 'testVendedor@gmail.com',
      telefono: '2474568766',
      tipo: 'Vendedor',
      password: 'test123'
    };
    let compradorData = {
      nombre: 'testComprador',
      email: 'testComprador@gmail.com',
      telefono: '2474568766',
      tipo: 'Comprador',
      password: 'test123'
    };

    app = express();
    app.use(express.json());
    const context = buildAppContext();
    configureRoutes(app, context);

    const vendedorRes = await request(app)
        .post('/usuarios/register')
        .send(vendedorData);
    expect(vendedorRes.status).toBe(201);
    vendedorId = vendedorRes.body._id || vendedorRes.body.id;

    const compradorRes = await request(app)
        .post('/usuarios/register')
        .send(compradorData);
    expect(compradorRes.status).toBe(201);
    compradorId = compradorRes.body._id || compradorRes.body.id;

    const vendedorLoginRes = await request(app)
        .post('/usuarios/login')
        .send({ email: vendedorData.email, password: vendedorData.password });
    expect(vendedorLoginRes.status).toBe(200);
    vendedorToken = vendedorLoginRes.body.token;

    const compradorLoginRes = await request(app)
        .post('/usuarios/login')
        .send({ email: compradorData.email, password: compradorData.password });
    expect(compradorLoginRes.status).toBe(200);
    compradorToken = compradorLoginRes.body.token;

    const globalProductoData = {
      vendedor: vendedorId.toString(),
      titulo: "globalTestProduct",
      descripcion: "producto global para tests",
      categorias: [{nombre: "test"}],
      precio: 100,
      moneda: "ARS",
      stock: 5,
      fotos: ["https://misfotos.com/productos/test.jpg"],
      activo: true
    };
    const resGlobalProducto = await request(app)
        .post('/productos')
        .set('Authorization', `Bearer ${vendedorToken}`)
        .send(globalProductoData);
    expect(resGlobalProducto.status).toBe(201);
    globalProductoId = resGlobalProducto.body._id || resGlobalProducto.body.id;

    const globalDireccionData = {
      calle: 'Calle Global',
      altura: '999',
      piso: 'PB',
      departamento: 'G',
      codigoPostal: '9999',
      ciudad: 'GlobalCity',
      provincia: 'GlobalProvince',
      pais: 'GlobalLand',
      lat: -34.6037,
      lon: -58.3816,
      usuario: compradorId,
    };
    const resGlobalDireccion = await request(app)
        .post('/direcciones')
        .set('Authorization', `Bearer ${compradorToken}`)
        .send(globalDireccionData);
    expect(resGlobalDireccion.status).toBe(201);
    globalDireccionEntregaId = resGlobalDireccion.body._id || resGlobalDireccion.body.id;
  });

  it('se registra y se logea un usuario', async () => {
    let userData = {
      nombre: 'testGuy',
      email: 'testGuy@gmail.com',
      telefono: '2474568766',
      tipo: 'Comprador',
      password: 'test123'
    };

    const userRes = await request(app)
        .post('/usuarios/register')
        .send(userData);
    expect(userRes.status).toBe(201);
    let userId = userRes.body._id || userRes.body.id;

    const userLoginRes = await request(app)
        .post('/usuarios/login')
        .send({ email: userData.email, password: userData.password });
    expect(userLoginRes.status).toBe(200);
    let userToken = userLoginRes.body.token;
    expect(userToken).toBeDefined();
  });

  it('el vendedor crea un producto', async () => {
    const testProductoData = {
      vendedor: vendedorId.toString(),
      titulo: "TestProduct",
      descripcion: "producto para tests",
      categorias: [{nombre: "test"}],
      precio: 100,
      moneda: "ARS",
      stock: 5,
      fotos: ["https://misfotos.com/productos/test.jpg"],
      activo: true
    };
    const resTestProducto = await request(app)
        .post('/productos')
        //.set('Authorization', `Bearer ${vendedorToken}`)
        .send(testProductoData);
    expect(resTestProducto.status).toBe(201);
    let testProductoId = resTestProducto.body._id || resTestProducto.body.id;
    expect(testProductoId).toBeDefined();
  });

  it('el comprador crea una direccion de entrega', async () => {
    const testDireccionData = {
      calle: 'Calle test',
      altura: '999',
      piso: 'PB',
      departamento: 'G',
      codigoPostal: '9999',
      ciudad: 'TestCity',
      provincia: 'TestProvince',
      pais: 'TestLand',
      lat: -34.6037,
      lon: -58.3816,
      usuario: compradorId,
    };
    const resTestDireccion = await request(app)
        .post('/direcciones')
        //.set('Authorization', `Bearer ${compradorToken}`)
        .send(testDireccionData);
    expect(resTestDireccion.status).toBe(201);
    globalDireccionEntregaId = resTestDireccion.body._id || resTestDireccion.body.id;
    expect(globalDireccionEntregaId).toBeDefined();
  });

  it('el comprador crea un pedido', async () => {
    const testPedidoData = {
      "comprador": compradorId,
      "moneda": "ARS",
      "direccionEntrega": globalDireccionEntregaId,
      "items": [
        {
          "producto": globalProductoId,
          "cantidad": 2
        }],
    }
    const resTestPedido = await request(app).post('/pedidos')
        //.set('Authorization', `Bearer ${compradorToken}`)
        .send(testPedidoData);
    if (resTestPedido.status !== 201) {
      console.error('Pedido creation failed:', resTestPedido.body);
      if (resTestPedido.body && resTestPedido.body.error) {
        console.error('Error detail:', resTestPedido.body.error);
      }
      if (resTestPedido.body && resTestPedido.body.stack) {
        console.error('Stack trace:', resTestPedido.body.stack);
      }
    }
    expect(resTestPedido.status).toBe(201);
    let testPedidoId = resTestPedido.body._id || resTestPedido.body.id;
    expect(testPedidoId).toBeDefined();

  });

});
