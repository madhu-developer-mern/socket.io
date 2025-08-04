const http = require("http");
const { Server } = require("socket.io");

const server = http.createServer();
const io = new Server(server, {
    cors: { origin: "*" }
});

io.on("connection", (socket) => {
    console.log("New client connected:", socket.id);

    socket.on("chat", (msg) => {
        console.log("Chat:", msg);
        io.emit("chat", msg); // broadcast to everyone
    });

    socket.on("disconnect", () => {
        console.log("Client disconnected");
    });
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});
