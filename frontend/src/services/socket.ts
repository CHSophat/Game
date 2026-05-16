import { io, Socket } from "socket.io-client";
import { usePlayerStore } from "../store/playerStore";

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (socket && socket.connected) return socket;
  const url = import.meta.env.VITE_WS_URL || "/ws";
  // socket.io-client treats path & url separately. For nginx setup we point at root
  // and configure path="/ws".
  socket = io(url.replace(/\/ws$/, "") || "/", {
    path: "/ws",
    auth: { token: usePlayerStore.getState().token },
    transports: ["websocket"],
    autoConnect: true,
  });
  return socket;
}

export function disconnectSocket() {
  socket?.disconnect();
  socket = null;
}
