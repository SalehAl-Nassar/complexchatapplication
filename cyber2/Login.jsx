import { useState } from "react";
import { api } from "../utils/api";

export default function Login({ setToken }) {
    const [username, setU] = useState("");
    const [password, setP] = useState("");

    const login = async () => {
        const res = await api.post("/auth/login", { username, password });
        setToken(res.data.token);
    };

    return (
        <div>
            <h2>Login</h2>
            <input placeholder="Username" onChange={(e) => setU(e.target.value)} />
            <input placeholder="Password" type="password" onChange={(e) => setP(e.target.value)} />
            <button onClick={login}>Login</button>
        </div>
    );
}
