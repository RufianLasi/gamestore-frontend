const API_URL = "http://localhost:8080/api";

const getAuthHeaders = () => {
  const token = localStorage.getItem("gamestore_token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

// --- AUTENTICACIÓN ---
export const loginUser = async (email, password) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : {};
  if (!res.ok) throw new Error(data.error || `Error ${res.status}: Acceso denegado o credenciales inválidas`);
  return data;
};

export const registerUser = async (name, email, password) => {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : {};
  if (!res.ok) throw new Error(data.error || `Error ${res.status}: Error al registrar usuario`);
  return data;
};

// --- VIDEOJUEGOS (CRUD) ---
export const getGames = async () => {
  const res = await fetch(`${API_URL}/games`);
  if (!res.ok) throw new Error("Error al cargar videojuegos");
  return res.json();
};

export const createGame = async (gameData) => {
  const res = await fetch(`${API_URL}/games`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(gameData),
  });
  if (!res.ok) throw new Error("No autorizado o error al crear juego");
  return res.json();
};

export const updateGame = async (id, gameData) => {
  const res = await fetch(`${API_URL}/games/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(gameData),
  });
  if (!res.ok) throw new Error("No autorizado o error al actualizar juego");
  return res.json();
};

export const deleteGame = async (id) => {
  const res = await fetch(`${API_URL}/games/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("No autorizado o error al eliminar juego");
};

// --- ÓRDENES ---
export const createOrder = async (orderData) => {
  const res = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(orderData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Error al procesar la compra");
  return data;
};

export const getOrders = async () => {
  const res = await fetch(`${API_URL}/orders`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Error al cargar órdenes");
  return res.json();
};