import { WebSocketServer, WebSocket } from "ws";
import http from "http";
import express from "express";
const app = express();
const server = app.listen(3000);
app.get("/", (req, res) => {
    res.send("hello");
});
const wss = new WebSocketServer({ server });
let userCount = 0;
wss.on("connection", function (ws) {
    ws.on("message", function (data) {
        wss.clients.forEach((user) => {
            if (user.readyState == WebSocket.OPEN) {
                user.send(data.toString());
            }
        });
    });
    console.log("user Count ", ++userCount);
    ws.send("hello Message from server ");
});
//# sourceMappingURL=index.js.map