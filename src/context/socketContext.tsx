import React, {createContext, useContext, useEffect, useState} from 'react';
import {useSocketService} from '../util/socketIo';

type SocketContextType = {
  joinChat: (chatId: string) => void;
  sendMessage: (message: any) => void;
  // अन्य methods जो आप expose करना चाहते हैं
};

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export const SocketProvider = ({
  children,
  userId,
}: {
  children: React.ReactNode;
  userId: string;
}) => {
  const socketService = useSocketService();
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (userId) {
      console.log('userId', userId);
      const socket = socketService.connect(userId);

      socket.on('connect', () => {
        setIsConnected(true);
      });

      socket.on('disconnect', () => {
        setIsConnected(false);
      });
    }

    return () => {
      socketService.disconnect();
    };
  }, [userId, socketService]);

  const joinChat = (chatId: string) => {
    if (isConnected) {
      socketService.emit('joinChat', {chatId});
      console.log('Joined chat:', chatId);
    } else {
      console.warn('Socket not connected, cannot join chat');
    }
  };

  const sendMessage = (message: any) => {
    if (isConnected) {
      socketService.emit('send_message', message);
    } else {
      console.warn('Socket not connected, cannot send message');
    }
  };

  return (
    <SocketContext.Provider value={{joinChat, sendMessage}}>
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
