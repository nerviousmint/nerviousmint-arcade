import { PUBLIC_WS_URL } from '$app/env/public';
//connect to room with websocket
//onMessage will be called when a message is received from the server
export function connectToRoom(roomId, onMessage) {
    //status of connect websocket
    let socket = null;
    let closedByPage = false;

    async function connect() {
        if (closedByPage) return;
        //get ticket from server
        const res = await fetch('/socket-ticket');
        const data = await res.json();
        const ticket = data.ticket;
        //open websocket connection
        socket = new WebSocket(PUBLIC_WS_URL);
        //connect and validate ticket and roomId
        socket.onopen = () => {
            socket.send(JSON.stringify({ type: 'auth', payload: { ticket } }));
            socket.send(JSON.stringify({ type: 'join', payload: { roomId } }));
        };
        //when reveive message, call onMessage; message will parse from json string to object
        socket.onmessage = (event) => {
            const msg = JSON.parse(event.data);
            onMessage(msg);
        };
        //when websocket is closed, reconnect
        socket.onclose = () => {
            if (closedByPage) return;
            connect();
        };
    }

    connect();

    return {
        //send message to server 
        send(type, payload = { }) {
            if (!socket || socket.readyState !== WebSocket.OPEN) return;
            socket.send(JSON.stringify({ type, payload }));
        },
        close() {
            closedByPage = true;
            if (socket) socket.close();
        }
    };
}
