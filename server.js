const WebSocket = require("ws");

// Create WebSocket server on port 8080
const wss = new WebSocket.Server({ port: 8080 });

console.log("WebSocket server running on ws://localhost:8080");

wss.on("connection", (ws) => {
  console.log("Client connected");

  // Send message to client
  ws.send("Welcome! Connected to WebSocket server.");

  // Receive message from client
  ws.on("message", (message) => {
    console.log("Received:", message.toString());

    // Echo back to client
    ws.send(`Server echo: ${message}`);
  });

  // Handle disconnect
  ws.on("close", () => {
    console.log("Client disconnected");
  });

  // Handle errors
  ws.on("error", (err) => {
    console.log("Error:", err.message);
  });
});