import mongoose from 'mongoose';
import 'dotenv/config';
import * as dotenv from "zod";
dotenv.config();

const PASSWORD_DB = process.env.PASSWORD_DB;
const DB_URI = `mongodb+srv://desarrollo-tienda-sol:${PASSWORD_DB}@cluster0.fbckdhe.mongodb.net/miBase?retryWrites=true&w=majority`;

export const connectToDB = async () => {
  try {
    await mongoose.connect(DB_URI);
    console.log("✅ Conectado a MongoDB Atlas con Mongoose");
  } catch (err) {
    console.error("❌ Error conectando a MongoDB:", err);
    throw err;
  }
};

