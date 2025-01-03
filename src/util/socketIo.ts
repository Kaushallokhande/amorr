import {useEffect, useRef, useCallback, useState} from 'react';
import io, {Socket} from 'socket.io-client';

const SOCKET_URL = 'http://192.168.61.48:8005';

export const useSocketService = () => {
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  const connect = useCallback((userId: string): Socket => {
    if (!socketRef.current) {
      socketRef.current = io(SOCKET_URL, {
        query: {userId},
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
        transports: ['websocket'],
      });

      // Connection events
      socketRef.current.on('connect', () => {
        console.log('Socket connected successfully');
        setIsConnected(true);
      });

      socketRef.current.on('connect_error', error => {
        console.error('Socket connection error:', error);
        setIsConnected(false);
      });

      socketRef.current.on('disconnect', () => {
        console.log('Socket disconnected');
        setIsConnected(false);
      });

      // Reconnection events
      socketRef.current.on('reconnect', attemptNumber => {
        console.log('Socket reconnected after', attemptNumber, 'attempts');
        setIsConnected(true);
      });

      socketRef.current.on('reconnect_attempt', () => {
        console.log('Attempting to reconnect...');
      });

      socketRef.current.on('reconnect_error', error => {
        console.error('Socket reconnection error:', error);
      });
    }

    return socketRef.current;
  }, []);

  const disconnect = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
      setIsConnected(false);
    }
  }, []);

  const emit = useCallback(
    (event: string, data: any): boolean => {
      if (socketRef.current && isConnected) {
        socketRef.current.emit(event, data);
        return true;
      } else {
        console.warn('Socket not connected, cannot emit event:', event);
        return false;
      }
    },
    [isConnected],
  );

  const on = useCallback((event: string, callback: (data: any) => void) => {
    if (socketRef.current) {
      socketRef.current.on(event, callback);
    } else {
      console.warn('Socket not connected, cannot listen to event:', event);
    }
  }, []);

  const off = useCallback((event: string) => {
    if (socketRef.current) {
      socketRef.current.off(event);
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (socketRef.current) {
        socketRef.current.removeAllListeners();
        disconnect();
      }
    };
  }, [disconnect]);

  return {
    connect,
    disconnect,
    emit,
    on,
    off,
    isConnected,
  };
};

// import {io} from 'socket.io-client';

// const socket_URl = "'http://192.168.61.48:8005";

// const socket = io(socket_URl, {
//   autoConnect: false,
// });
// const connectSocket = () => {
//   if (!socket.connected) {
//     socket.connect();
//   }
// };
// const disconnectSocket = () => {
//   if (socket.connected) {
//     socket.disconnect();
//   }
// };
// const emit = (event: string, data: any) => {
//   if (socket.connected) {
//     socket.emit(event, data);
//   } else {
//     console.error('Socket is not connected. Cannot emit event', event);
//   }
// };
// const onEvent = (event: string, callback: (data: any) => void) => {
//   socket.on(event, callback);
// };
// const offEvent = (event: any) => {
//   socket.off(event);
// };
// export {socket, connectSocket, disconnectSocket, emit, onEvent, offEvent};
