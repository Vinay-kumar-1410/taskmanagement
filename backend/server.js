const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const dotenv = require("dotenv");

const sequelize = require("./config/database");

dotenv.config();

const app = express();

// ==========================
// Middleware
// ==========================

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// ==========================
// HTTP Server
// ==========================

const server = http.createServer(app);

// ==========================
// Socket.IO
// ==========================

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "DELETE"]
    }
});

// Make io available in routes
app.set("io", io);

io.on("connection", (socket) => {

    console.log("✅ User Connected:", socket.id);

    socket.on("disconnect", () => {

        console.log("❌ User Disconnected:", socket.id);

    });

});

// ==========================
// Routes
// ==========================

app.get("/", (req, res) => {

    res.send("Task Management API Running");

});

app.use("/api/auth", require("./routes/auth"));
app.use("/api/tasks", require("./routes/tasks"));
app.use("/api/profile", require("./routes/profile"));

// ==========================
// Models
// ==========================

require("./models/User");
require("./models/Task");

// ==========================
// Database
// ==========================

sequelize.sync()
    .then(() => {

        console.log("✅ MySQL Database Connected");

    })
    .catch((err) => {

        console.log(err);

    });

// ==========================
// Server
// ==========================

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {

    console.log(`🚀 Server running on port ${PORT}`);

});