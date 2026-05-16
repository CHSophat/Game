import { useEffect, useRef } from "react";
import { Socket } from "socket.io-client";
import { getSocket } from "../services/socket";

type Handler = (...args: any[]) => void;

export function useWebSocket(events: Record<string, Handler> = {}) {
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    const s = getSocket();
    socketRef.current = s;
    Object.entries(events).forEach(([event, handler]) => s.on(event, handler));
    return () => {
      Object.entries(events).forEach(([event, handler]) => s.off(event, handler));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return socketRef;
}
