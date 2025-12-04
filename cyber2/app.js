import { useState } from "react";
import Login from "./components/Login";
import ChatRoom from "./components/ChatRoom";

function App() {
    const [token, setToken] = useState(null);

    return <div>{token ? <ChatRoom token={token} /> : <Login setToken={setToken} />}</div>;
}

export default App;
