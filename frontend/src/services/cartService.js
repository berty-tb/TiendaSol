import axios from "axios";

const USE_API = false;
const API_BASE = process.env.REACT_APP_API_BASE || "";
const STORAGE_KEY = "cart";

function getCartLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.error("cartService.getCartLocal parse error", err);
    return [];
  }
}

function saveCartLocal(cart) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    return cart;
  } catch (err) {
    console.error("cartService.saveCartLocal error", err);
    throw err;
  }
}

function mapFrontendItemsToApi(items) {
  return items.map((it) => ({ producto: it.id, cantidad: Number(it.quantity || 0) }));
}

function normalizeConfirmResponse(respData) {
  if (!respData) return { mensaje: "No response", pedidos: [] };
  if (Array.isArray(respData)) return { mensaje: "Pedidos generados", pedidos: respData };
  if (respData.pedidos) return respData;
  if (respData.mensaje && respData.pedidos) return respData;
  return { mensaje: "OK", pedidos: respData };
}

export async function getCart() {
  return getCartLocal();
}

export async function saveCart(cart) {
  return saveCartLocal(cart);
}

export async function addItem(item) {
  const cart = getCartLocal();
  const idx = cart.findIndex((i) => i.id === item.id);
  if (idx >= 0) {
    cart[idx].quantity = (cart[idx].quantity || 0) + (item.quantity || 1);
  } else {
    cart.push({ ...item, quantity: item.quantity || 1 });
  }
  saveCartLocal(cart);
  return cart;
}

export async function removeItem(productId) {
  const cart = getCartLocal().filter((i) => i.id !== productId);
  saveCartLocal(cart);
  return cart;
}

export async function updateQuantity(productId, quantity) {
  const q = Math.max(1, Math.floor(Number(quantity) || 1));
  const cart = getCartLocal().map((i) => (i.id === productId ? { ...i, quantity: q } : i));
  saveCartLocal(cart);
  return cart;
}

export async function clearCart() {
  localStorage.removeItem(STORAGE_KEY);
  return [];
}

export async function confirmCart({ comprador, direccion, items = [], options = {} } = {}) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("El carrito está vacío.");
  }

  for (const it of items) {
    if (!it.id) throw new Error("Cada item debe tener un id de producto.");
    if (!Number.isFinite(it.quantity) || it.quantity <= 0) {
      throw new Error(`Cantidad inválida para el producto ${it.id}`);
    }
  }

  if (USE_API) {
    if (typeof direccion !== "string" || direccion.trim().length === 0) {
      throw new Error("Cuando USE_API = true, 'direccion' debe ser el id (string) de la dirección en el backend.");
    }

    const headers = {};
    const token = options.token || (typeof window !== "undefined" ? localStorage.getItem("token") : null);
    if (token) headers.Authorization = `Bearer ${token}`;

    const payload = {
      comprador: comprador || "buyer-guest",
      moneda: "ARS",
      direccionEntrega: direccion,
      items: mapFrontendItemsToApi(items),
    };

    try {
      const resp = await axios.post(`${API_BASE}/checkout`, payload, { headers });
      return normalizeConfirmResponse(resp.data);
    } catch (err) {
      console.error("cartService.confirmCart error:", err.response?.data ?? err.message);
      throw err;
    }
  }

  const groups = items.reduce((acc, it) => {
    const seller = it.seller || "sin-vendedor";
    (acc[seller] = acc[seller] || []).push(it);
    return acc;
  }, {});

  const pedidos = Object.entries(groups).map(([vendedor, itemsDelVendedor], idx) => {
    const total = itemsDelVendedor.reduce((s, it) => s + (it.price || 0) * (it.quantity || 0), 0);
    return {
      id: `MOCK-${Date.now()}-${idx}`,
      vendedor,
      items: itemsDelVendedor.map((it) => ({
        cantidad: it.quantity,
        precioUnitario: it.price,
        subtotal: (it.price || 0) * (it.quantity || 0),
      })),
      moneda: "ARS",
      direccionEntrega: direccion,
      total,
      estado: "Pendiente",
    };
  });

  return { mensaje: "Pedidos generados (simulado)", pedidos };
}