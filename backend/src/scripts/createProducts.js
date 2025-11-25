// cargarProductos.js
import fetch from "node-fetch";

const ENDPOINT = "http://localhost:4000/productos";

const VENDEDORES = [
  "68e9022c018458b5e8eaed7a",
  "6912438f80e1e4e56d40255d",
  "69122c13a9229a73f243e541",
  "690abcb9c589229046df4112",
];

const CATEGORIAS = [
  ["ropa", "moda"],
  ["tecnología", "gadgets"],
  ["hogar", "decoración"],
  ["deporte", "fitness"],
  ["accesorios", "moda"],
  ["gaming", "consolas"],
];

const MONEDAS = ["ARS", "USD", "BRL"];

const UNSPLASH = {

  ropa: "https://source.unsplash.com/featured/?clothes,fashion",
  tecnología: "https://unsplash.com/photos/a-laptop-computer-sitting-on-top-of-a-wooden-desk-5zRobmvaFLU",
  hogar: "https://source.unsplash.com/featured/?home,decoration",
  deporte: "https://source.unsplash.com/featured/?sports,fitness",
  accesorios: "https://source.unsplash.com/featured/?accessories,jewelry",
  gaming: "https://source.unsplash.com/featured/?gaming,console",
};

function generarProducto(i) {
  const categoriaBase = CATEGORIAS[Math.floor(Math.random() * CATEGORIAS.length)];
  const vendedor = VENDEDORES[Math.floor(Math.random() * VENDEDORES.length)];
  const moneda = MONEDAS[Math.floor(Math.random() * MONEDAS.length)];

  const categorias = categoriaBase.map((nombre) => ({nombre})); // ✅ ahora es array de objetos

  const titulo = `${categoriaBase[0][0].toUpperCase() + categoriaBase[0].slice(1)} ${i + 1}`;
  const descripcion = `Producto ${categoriaBase[0]} de excelente calidad, ideal para uso diario.`;
  const precio = Math.floor(Math.random() * 50000) + 1000;
  const stock = Math.floor(Math.random() * 100) + 1;
  const fotos = [`${UNSPLASH[categoriaBase[0]]}&sig=${i}`];

  return {
    vendedor,
    titulo,
    descripcion,
    categorias, // ✅ array de objetos con nombre
    moneda,
    stock,
    fotos,
    precio,
  };
}

async function main() {
  for (let i = 0; i < 100; i++) {
    const producto = generarProducto(i);
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(producto),
      });

      if (!res.ok) {
        //console.error(`❌ Error en producto ${i + 1}:`, await res.text());
      } else {
        //console.log(`✅ Producto ${i + 1} cargado correctamente`);
      }
    } catch (err) {
      //console.error(`⚠️ Falló el envío del producto ${i + 1}:`, err.message);
    }
  }
}

main();
