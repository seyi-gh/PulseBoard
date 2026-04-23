import { useEffect, useRef } from 'react';
import type { MetricsPayload } from '@/types';

const WS_URL = import.meta.env.DEV
  ? 'ws://localhost:4000/ws'
  : `${window.location.protocol === 'https:' ? 'wss' : 'ws'}://${window.location.host}/ws`;

export function useWebSocket(onMessage: (data: MetricsPayload) => void, enabled = true) {
  const onMessageRef = useRef(onMessage);
  const disposedRef = useRef(false);
  const retryRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    onMessageRef.current = onMessage;
  }, [onMessage]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    disposedRef.current = false;

    function connect() {
      const ws = new WebSocket(WS_URL);
      wsRef.current = ws;

      ws.onmessage = (e) => {
        try {
          const msg = JSON.parse(e.data as string);
          if (msg.type === 'metrics_update') {
            onMessageRef.current(msg.payload as MetricsPayload);
          }
        } catch {
          // ignore malformed
        }
      };

      ws.onclose = () => {
        if (disposedRef.current) {
          return;
        }

        retryRef.current = setTimeout(connect, 3000);
      };

      ws.onerror = () => {
        if (disposedRef.current) {
          return;
        }

        if (ws.readyState === WebSocket.OPEN) {
          ws.close();
        }
      };
    }

    connect();

    return () => {
      disposedRef.current = true;

      if (retryRef.current) clearTimeout(retryRef.current);

      const ws = wsRef.current;
      if (!ws) {
        return;
      }

      if (ws.readyState === WebSocket.CONNECTING) {
        ws.onopen = () => ws.close();
        return;
      }

      if (ws.readyState === WebSocket.OPEN) {
        ws.close();
      }
    };
  }, [enabled]);
}