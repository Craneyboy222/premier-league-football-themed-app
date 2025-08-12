import { useState, useEffect, useRef } from 'react';

export const useWebSocket = (url: string) => {
  const [message, setMessage] = useState<string | null>(null);
  const socket = useRef<WebSocket | null>(null);

  useEffect(() => {
    socket.current = new WebSocket(url);

    socket.current.onmessage = (event) => {
      setMessage(event.data);
    };

    return () => {
      socket.current?.close();
    };
  }, [url]);

  const sendMessage = (msg: string) => {
    socket.current?.send(msg);
  };

  return { message, sendMessage };
};