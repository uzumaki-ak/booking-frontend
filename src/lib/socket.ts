// Socket.io client singleton — lazy-init so it doesn't connect until first use
// Reusing one socket avoids duplicate connections when multiple hooks subscribe

import { io, type Socket } from "socket.io-client";
import { env } from "./env";
import type { ClientToServerEvents, ServerToClientEvents } from "@/types";

type Sock = Socket<ServerToClientEvents, ClientToServerEvents>;

let socket: Sock | null = null;

export const getSocket = (): Sock => {
  if (socket) return socket;
  socket = io(env.SOCKET_URL, {
    withCredentials: true,
    transports: ["websocket", "polling"],
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionAttempts: Infinity,
  });
  return socket;
};
