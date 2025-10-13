import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';

let mongoServer;

process.env.JWT_SECRET = 'testsecret';

export async function setupTestDB() {
    mongoServer = await MongoMemoryServer.create(); //creo db en memoria
    const uri = mongoServer.getUri();

    await mongoose.connect(uri); //le conecto mongoose

    console.log('Test DB conectado en memoria');
}

//limpia db despues de los test
export async function teardownTestDB() {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    await mongoServer.stop();
    
    console.log('Test DB limpiado');
}

//limpiar colecciones entre test
export async function clearTestDB() {
    const collections = mongoose.connection.collections;
    
    for (const key in collections) {
        await collections[key].deleteMany({});
    }
}