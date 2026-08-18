const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();

app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // socket.on("message", (message) => {
  //   console.log("Message:", message);

  //   io.emit("message", {
  //     userId: socket.id,
  //     message: message,
  //   });
  // });
  socket.on("message", (message) => {
    console.log("Message:", message);

    io.emit("message", {
      userId: socket.id,
      message: message,
    });
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});
