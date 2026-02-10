import { createServer } from "http";
import { Server } from "socket.io";
import express from "express";
type Message = {
  message: string;
  username: string;
};

const app = express();
const httpServer = createServer();
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173",
  },
});

io.on("connection", (socket) => {
  io.emit("join noti", { message: " A new User jointed..." });

  socket.on("disconnect", () => {
    console.log("A user is disconneted...");
    io.emit("leave noti", { message: "A new user Leave..." });
  });

  socket.on("send Message", ({ message, username }: Message) => {
    console.log(message, username);
    io.emit("send Message", { message, username });
  });
});

httpServer.listen(3000, () => {
  console.log("Server is listening on port 3000");
});
