import { ProductoModel } from "../../Schema/mongoose/ProductSchema.js";

export const initIndexes = async () => {
    await ProductoModel.init();
};
