import { useEffect, useState } from "react";
import io from "socket.io-client";
import { api } from "../utils/api";

export default function ChatRoom({ token }) {
    const socket = io("http://localhost:5000");
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");
    const [typing, setTyping] = useState("");

    const room = "general";

    useEffect(() => {
        socket.emit("join_room", room);

        api.get(`/messages/${room}`).then((res) => setMessages(res.data));

        socket.on("receive_message", (msg) => {
            setMessages((prev) => [...prev, msg]);
        });

        socket.on("typing", (user) => setTyping(`${user} is typing...`));
    }, []);

    const sendMessage = () => {
        socket.emit("send_message", {
            room,
            sender: "User",
            text,
        });
        setText("");
    };

    const sendTyping = () => {
        socket.emit("typing", { room, user: "User" });
    };

    return (
        <div>
            <h2>Chat Room</h2>

            {messages.map((m) => (
                <p key={m._id}><b>{m.sender}:</b> {m.text}</p>
            ))}

            <p>{typing}</p>

            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={sendTyping}
            />
            <button onClick={sendMessage}>Send</button>
        </div>
    );
}
