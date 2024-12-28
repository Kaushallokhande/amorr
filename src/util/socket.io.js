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
