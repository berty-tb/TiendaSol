import { setupTestDB, teardownTestDB, clearTestDB } from "../setup/testMemoryServer.js";
import { NotificacionModel as Notificacion } from "../../src/Schema/mongoose/NotificacionSchema.js";
import { UsuarioModel as User} from "../../src/Schema/mongoose/UsuarioSchema.js";
import { NotificationService } from "../../src/Services/NotificationService.js";
import { UserRepository } from "../../src/Repositories/UserRepository.js";
import { NotificacionRepository } from "../../src/Repositories/NotificacionRepository.js";
import mongoose  from "mongoose";
import request from "supertest";
import { app } from '../../src/app/testApp.js';

describe("Sistema de notificaciones - Tests completos", () => {
    const idUsuario1 = "6718cfe4b7a7b91f62d49ff3";
    const idUsuario2 = "6718cffab7a7b91f62d49ff4";
    const idNotificacionNoLeida = new mongoose.Types.ObjectId();
    const idNotificacionLeida = new mongoose.Types.ObjectId();

    let userRepository;
    let notificacionRepository;
    let notificacionService;

    beforeAll(async () => {
        await setupTestDB();
        
        userRepository = new UserRepository();
        notificacionRepository = new NotificacionRepository();
        notificacionService = new NotificationService(notificacionRepository, userRepository, null);
    });

    afterAll(async () => {
        await teardownTestDB();
    });

    beforeEach(async () => {
        await clearTestDB();

        await User.create([
            { _id: idUsuario1, nombre: "Usuario 1", email: "user1@test.com", password: "pass123", tipo: "Comprador", telefono: "123456789" },
            { _id: idUsuario2, nombre: "Usuario 2", email: "user2@test.com", password: "pass456", tipo: "Vendedor", telefono: "987654321" }
        ]);

        await Notificacion.create([
            {
                //_id: "6dcd4ce23d88e2ee9568ba546c007c63a7f3f3b5f7f8c09a10b3e1edb0f5e6c2",
                usuarioDestino: idUsuario1,
                mensaje: "Tu pedido #4587 ha sido enviado.",
                leida: false,
                fecha: new Date("2025-10-14T10:00:00Z")
            },
            {
                _id: idNotificacionLeida,
                usuarioDestino: idUsuario1,
                mensaje: "Tu pedido #4587 fue entregado.",
                leida: true,
                fechaLeida: new Date("2025-10-11T09:00:00Z"),
                fecha: new Date("2025-10-13T15:00:00Z")
            },
            {
                _id: idNotificacionNoLeida,
                usuarioDestino: idUsuario1,
                mensaje: "Tienes un mensaje nuevo.",
                leida: false,
                fecha: new Date("2025-10-12T08:00:00Z")
            },
            {
                //_id: "1dcca23355272056f04fe8bf20edfce0f3a2b9e5c4d8e7f6a5b4c3d2e1f0a9b8",
                usuarioDestino: idUsuario2,
                mensaje: "Tienes un nuevo pedido asignado.",
                leida: false,
                fecha: new Date("2025-10-14T11:00:00Z")
            }
        ]);
    });



    describe("GET /usuarios/:idUsuario/notificaciones - Tests de API", () => {
        
        describe("Filtro por estado 'no_leidas'", () => {
            test("debe devolver solo las notificaciones no leídas de un usuario", async () => {
                const response = await request(app)
                    .get(`/usuarios/${idUsuario1}/notificaciones?estado=no_leidas`)
                    .expect(200);

                expect(response.body).toHaveLength(2);
                response.body.forEach(notif => {
                    expect(notif.leida).toBe(false);
                });
            });

            test("debe devolver array vacío si no hay notificaciones no leídas", async () => {
                // Marcar todas como leídas
                await Notificacion.updateMany(
                    { usuarioDestino: idUsuario1 },
                    { $set: { leida: true, fechaLeida: new Date() } }
                );

                const response = await request(app)
                    .get(`/usuarios/${idUsuario1}/notificaciones?estado=no_leidas`)
                    .expect(200);

                expect(response.body).toHaveLength(0);
            });
        });

        describe("Filtro por estado 'leidas'", () => {
            test("debe devolver solo las notificaciones leídas de un usuario", async () => {
                const response = await request(app)
                    .get(`/usuarios/${idUsuario1}/notificaciones?estado=leidas`)
                    .expect(200);

                expect(response.body).toHaveLength(1);
                expect(response.body[0].leida).toBe(true);
                expect(response.body[0].mensaje).toBe("Tu pedido #4587 fue entregado.");
                expect(response.body[0].fechaLeida).toBeDefined();
            });

            test("debe devolver array vacío si no hay notificaciones leídas", async () => {
                const response = await request(app)
                    .get(`/usuarios/${idUsuario2}/notificaciones?estado=leidas`)
                    .expect(200);

                expect(response.body).toHaveLength(0);
            });
        });

        describe("Filtro por estado 'todas'", () => {
            test("debe devolver todas las notificaciones del usuario ordenadas por fecha", async () => {
                const response = await request(app)
                    .get(`/usuarios/${idUsuario1}/notificaciones?estado=todas`)
                    .expect(200);

                expect(response.body).toHaveLength(3);
            });

            test("debe funcionar sin parámetro estado (default a todas)", async () => {
                const response = await request(app)
                    .get(`/usuarios/${idUsuario1}/notificaciones`)
                    .expect(200);

                expect(response.body).toHaveLength(3);
            });
        });
    })
    
    describe("PATCH /notificaciones/:id/lectura - Tests de API", () => {
        
        test("debe marcar una notificación no leída como leída", async () => {
            const response = await request(app)
                .patch(`/notificaciones/${idNotificacionNoLeida}/lectura`)
                .expect(200);

            // Verificar que la notificación se actualizó en la BD
            const notificacionActualizada = await Notificacion.findById(idNotificacionNoLeida);
            expect(notificacionActualizada.leida).toBe(true);
            expect(notificacionActualizada.fechaLeida).toBeDefined();
            expect(notificacionActualizada.fechaLeida).toBeInstanceOf(Date);
        });

        test("debe retornar 400 si la notificación ya está leída", async () => {
            const response = await request(app)
                .patch(`/notificaciones/${idNotificacionLeida}/lectura`)
                .expect(400);

            expect(response.body).toHaveProperty("error");
        });
    })
});