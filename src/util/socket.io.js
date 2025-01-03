import io from 'react-native-socket.io-client';
const socket_url = 'socket url';
const socket = io('http://10.0.2.2:8005', {transports: ['websocket']});
socket.on('connect', () => {
  console.log('Connected to the socket server!');
});
socket.on('disconnect', () => {
  console.log('Disconnected from the socket server.');
});
export default socket;
// import io from 'socket.io-client';

// const SOCKET_URL = 'http://10.0.2.2:8005'; // अपने बैकएंड सर्वर का URL

// class SocketService {
//   private static instance: SocketService;
//   private socket: any = null;

//   private constructor() {}

//   static getInstance(): SocketService {
//     if (!SocketService.instance) {
//       SocketService.instance = new SocketService();
//     }
//     return SocketService.instance;
//   }

//   connect(userId: string) {
//     this.socket = io(SOCKET_URL, {
//       query: { userId }
//     });

//     this.socket.on('connect', () => {
//       console.log('Socket connected');
//     });

//     this.socket.on('connect_error', (error: any) => {
//       console.error('Socket connection error:', error);
//     });

//     return this.socket;
//   }

//   disconnect() {
//     if (this.socket) {
//       this.socket.disconnect();
//       this.socket = null;
//     }
//   }

//   emit(event, data) {
//     if (this.socket) {
//       this.socket.emit(event, data);
//     }
//   }

//   on(event: string, callback: Function) {
//     if (this.socket) {
//       this.socket.on(event, callback);
//     }
//   }

//   off(event: string) {
//     if (this.socket) {
//       this.socket.off(event);
//     }
//   }
// }

// export default SocketService;