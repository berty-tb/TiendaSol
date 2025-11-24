import { io } from "socket.io-client";

const SOCKET_URL = (process.env.REACT_APP_SOCKET_URL || process.env.REACT_APP_API_URL || window.location.origin).replace(/\/+$/, "");

const socket = io(SOCKET_URL, {
  withCredentials: false,
  auth: () => {
    const token = localStorage.getItem("token");
    return token ? { token } : {};
  },
  transports: ["websocket"],
  path: process.env.REACT_APP_SOCKET_PATH || "/socket.io",
  autoConnect: true,
});

export default socket;