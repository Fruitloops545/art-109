
const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    transports: ["websocket"]
});

app.use(express.static(path.join(__dirname, "public")));

// Store the shared drawing
let drawingHistory = [];

io.on("connection", (socket) => {

    console.log("An artist joined!");

    // Send existing artwork to new artists
    socket.emit("history", drawingHistory);

    // Update the number of connected artists
    io.emit("artistCount", io.engine.clientsCount);

    // Receive and share drawing strokes
    socket.on("draw", (data) => {

        if (!data || typeof data !== "object") return;

        const coordinates = [
            data.x0, data.y0, data.x1, data.y1
        ];

        if (!coordinates.every(n =>
            Number.isFinite(n) && n >= 0 && n <= 1
        )) return;

        if (typeof data.color !== "string" ||
            !/^#[0-9a-fA-F]{6}$/.test(data.color)) return;

        if (!Number.isFinite(data.size) ||
            data.size < 1 || data.size > 40) return;

        const stroke = {
            x0: data.x0,
            y0: data.y0,
            x1: data.x1,
            y1: data.y1,
            color: data.color,
            size: data.size,
            neon: data.neon === true,
            eraser: data.eraser === true
        };

        if (drawingHistory.length >= 100000) return;

        drawingHistory.push(stroke);

        io.emit("draw", stroke);
    });

    // Clear the canvas for everyone
    socket.on("clear", () => {
        drawingHistory = [];
        io.emit("clear");
    });

    socket.on("disconnect", () => {
        console.log("An artist left!");
        io.emit("artistCount", io.engine.clientsCount);
    });

});

const PORT = process.env.PORT || 3000;

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Doodle Room running on port ${PORT}`);
});
