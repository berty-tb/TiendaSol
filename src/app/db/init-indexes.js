import { ProductoModel } from "../../models/ProductSchema.js";

export const initIndexes = async () => {
    await ProductoModel.init();
    console.log("🧭 Índices inicializados (Producto)");

    // await OtroModelo.init();
};
