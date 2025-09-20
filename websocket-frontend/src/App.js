import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
function App() {
    const [socket, setSocket] = useState(null);
    const [message, setMessage] = useState([]);
    const [latest, setLatest] = useState("");
    useEffect(() => {
        const socket = new WebSocket("ws://localhost:3000");
        socket.onopen = () => {
            console.log("connected");
            setSocket(socket);
        };
        socket.onmessage = (data) => {
            setMessage(m => [...m, data.data]);
        };
        return () => {
            socket.close();
        };
    }, []);
    if (!socket) {
        return _jsx(_Fragment, { children: ".....Loading" });
    }
    return (_jsx(_Fragment, { children: _jsxs("div", { style: { display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }, children: [_jsx("div", { children: message.map((msg, i) => (_jsx("div", { children: msg }, i))) }), _jsx("input", { onChange: (e) => {
                        setLatest(e.target.value);
                    } }), _jsx("button", { onClick: () => {
                        socket.send(latest);
                    }, children: "Send message" })] }) }));
}
export default App;
//# sourceMappingURL=App.js.map