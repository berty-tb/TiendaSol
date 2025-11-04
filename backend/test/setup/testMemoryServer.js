import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { MongoMemoryReplSet } from 'mongodb-memory-server';

let replSet;

process.env.JWT_SECRET = 'testsecret';

export async function setupTestDB() {
    replSet = await MongoMemoryReplSet.create();
    const uri = replSet.getUri();
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Test DB conectado en memoria');
}

//limpia db despues de los test
export async function teardownTestDB() {
    await mongoose.disconnect();
    await replSet.stop();
    console.log('Test DB limpiado');
}

//limpiar colecciones entre test
export async function clearTestDB() {
    const collections = mongoose.connection.collections;
    
    for (const key in collections) {
        await collections[key].deleteMany({});
    }
}