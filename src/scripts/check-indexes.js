import mongoose from "mongoose";
import { ProductoModel } from "../src/models/ProductSchema.js";

const uri = process.env.MONGO_URI || "mongodb://localhost:27017/tienda-sol";

(async () => {
    try {
        await mongoose.connect(uri);
        await ProductoModel.init(); // asegura índices
        const idx = await ProductoModel.collection.indexes();
        console.log("Índices de Producto:");
        for (const i of idx) console.log(`- ${i.name} :: ${JSON.stringify(i.key)}`);
    } catch (e) {
        console.error(e);
    } finally {
        await mongoose.disconnect();
    }
})();
