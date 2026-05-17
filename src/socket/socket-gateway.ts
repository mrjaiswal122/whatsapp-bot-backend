import {
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Socket, Server } from 'socket.io';

@WebSocketGateway(3002, {})
export class SocketGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;

  handleConnection(client: Socket) {
    console.log('new user connected..', client.id);

    this.server.emit('user-joines', {
      message: `user joined the :${client.id}`,
    });
  }
  handleDisconnect(client: Socket) {
    console.log('user disconnected..', client.id);

    this.server.emit('user-left', {
      message: `user left the :${client.id}`,
    });
  }

  @SubscribeMessage('newMessage')
  //   handleNewMessage(@MessageBody() message: any) {
  //     console.log(message);
  //   }
  handleNewMessage(client: Socket, message: any) {
    console.log(message);

    client.emit('reply', 'This is a reply');

    this.server.emit('reply', 'broadcasting..');
  }
}
