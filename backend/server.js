import express from "express";
import http from "http";
import { Server as SocketIOServer } from "socket.io";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import pollRoutes from "./routes/pollRoutes.js";
import voteRoutes from "./routes/voteRoutes.js";
import resultsRoutes from "./routes/resultsRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

import { errorHandler } from "./middleware/errorHandler.js";
import helmet from "helmet";
import rateLimit from "express-rate-limit";


dotenv.config();

const app = express();


app.use(express.json());

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN, 
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);


app.use(helmet());


const limiter = rateLimit({
  windowMs: 10 * 60 * 1000, 
  max: 100,
  message: "Too many requests. Try again later.",
});
app.use(limiter);


app.use("/api/auth", authRoutes);
app.use("/api/poll", pollRoutes);
app.use("/api/votes", voteRoutes);
app.use("/api/results", resultsRoutes);
app.use("/api/admin", adminRoutes);


app.get("/", (req, res) => {
  res.send("Backend makkhan chal rha hai 👍");
});


app.use(errorHandler);


connectDB();


const server = http.createServer(app);

const ioInstance = new SocketIOServer(server, {
  cors: {
    origin: process.env.CLIENT_ORIGIN,
    methods: ["GET", "POST"],
    credentials: true,
  },
});

ioInstance.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("joinPoll", (pollId) => {
    socket.join(pollId);
    console.log(`User joined poll room: ${pollId}`);
  });

  socket.on("joinAdmin", () => {
    socket.join("adminDashboard");
    console.log("Admin joined dashboard room");
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

export const io = ioInstance;


const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
