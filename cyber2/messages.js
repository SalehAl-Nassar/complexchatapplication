const Message = require("./models/Message");

module.exports = (io) => {
    io.on("connection", (socket) => {
        console.log("⚡ User connected:", socket.id);

        socket.on("join_room", (room) => {
            socket.join(room);
        });

        socket.on("typing", ({ room, user }) => {
            socket.to(room).emit("typing", user);
        });

        socket.on("send_message", async (data) => {
            const msg = await Message.create(data);
            io.to(data.room).emit("receive_message", msg);
        });

        socket.on("disconnect", () => {
            console.log("❌ User disconnected");
        });
    });
};
