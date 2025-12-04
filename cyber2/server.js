const express = require("express");
const cors = require("cors");
const http = require("http");
const socketio = require("socket.io");

const connectDB = require("./config/database");
const authRoutes = require("./routes/auth");
const msgRoutes = require("./routes/messages");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use("/auth", authRoutes);
app.use("/messages", msgRoutes);

const server = http.createServer(app);
const io = socketio(server, {
    cors: {
        origin: "*",
    },
});

require("./socket")(io);

server.listen(5000, () => console.log("🚀 Server running on port 5000"));
