import {MongoClient, ServerApiVersion} from 'mongodb';

const uri = "mongodb+srv://desarrollo-tienda-sol:<db_password>@cluster0.fbckdhe.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

export const connectToDB = async (dbUri) => {
  const client = new MongoClient(dbUri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    }
  });

  try {
    await client.connect();
    await client.db("admin").command({ping: 1});
    console.log("✅ Conectado a MongoDB Atlas");
    return client;
  } catch (err) {
    console.error("❌ Error conectando a MongoDB:", err);
    throw err;
  }
};