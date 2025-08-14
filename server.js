const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // allow your frontend
  }
});

let counter = 0;

io.on("connection", (socket) => {
  console.log("user connected");

  // send current value
  socket.emit("update", counter);

  socket.on("increment", () => {
    counter++;
    io.emit("update", counter); // broadcast to everyone
  });

  socket.on("disconnect", () => {
    console.log("user disconnected");
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});
