// Single shared Socket.io connection across the app
// The connection is created once in lib/socket.ts; this hook just hands it back

import { useEffect, useState } from "react";
import { getSocket } from "@/lib/socket";

export const useSocket = () => {
  const socket = getSocket();
  const [connected, setConnected] = useState(socket.connected);

  useEffect(() => {
    const onConnect = () => setConnected(true);
    const onDisconnect = () => setConnected(false);
    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, [socket]);

  return { socket, connected };
};
