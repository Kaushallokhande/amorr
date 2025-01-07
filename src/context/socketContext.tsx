import React, {createContext, useContext, useEffect, useState} from 'react';
import io, {Socket} from 'socket.io-client';

type SocketContextType = {
  joinChat: (chatId: string) => void;
  sendMessage: (message: any) => void;
  isConnected: boolean;
};

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export const SocketProvider = ({
  children,
  userId,
}: {
  children: React.ReactNode;
  userId: string;
}) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (userId) {
      console.log('Connecting socket with userId:', userId);

      const newSocket = io('http://192.168.27.48:8005', {
        query: {userId},
      });
      newSocket.on('connect', () => {
        console.log('Socket connected');
        setIsConnected(true);
      });

      newSocket.on('disconnect', () => {
        console.log('Socket disconnected');
        setIsConnected(false);
      });

      setSocket(newSocket);

      return () => {
        console.log('Cleaning up socket');
        newSocket.close();
        setIsConnected(false);
        setSocket(null);
      };
    }
  }, [userId]);

  const joinChat = (chatId: string) => {
    if (socket && isConnected) {
      socket.emit('joinChat', {chatId});
      console.log('Joined chat:', chatId);
    } else {
      console.log(socket);
      console.warn('Socket not connected, cannot join chat');
    }
  };
  const sendMessage = (message: any) => {
    if (socket && isConnected) {
      socket.emit('sendMessage', message);
      console.log('sended the message', message);
    } else {
      console.warn('Socket not connected, cannot send message');
    }
  };
  

  return (
    <SocketContext.Provider
      value={{joinChat, sendMessage, isConnected, socket, setSocket}}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};
