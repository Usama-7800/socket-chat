  import { useState, useEffect } from "react";
  import { io } from "socket.io-client";

  const socket = io("http://localhost:5000");

  function App() {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([
      {
        userId: "bot",
        message: "You look amazing today. Want to share a new idea?",
      },
      {
        userId: "friend",
        message: "Absolutely! I’m ready to build something beautiful.",
      },
      {
        userId: "bot",
        message: "Then let’s make this chat feel premium and alive.",
      },
    ]);

    useEffect(() => {
      socket.on("message", (data) => {
        setMessages((prevMessages) => [...prevMessages, data]);
      });

      return () => {
        socket.off("message");
      };
    }, []);

    const sendMessage = () => {
      if (!message.trim()) return;

      socket.emit("message", message);
      setMessage("");
    };

    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-blue-600 px-6 py-4">
            <h1 className="text-xl font-bold text-white">Mini Chat App</h1>
            <p className="text-sm text-blue-100">Real-time chat with Socket.IO</p>
          </div>

          {/* Messages */}
          <div className="h-[400px] overflow-y-auto p-5 space-y-3">
            {messages.length === 0 ? (
              <div className="h-full flex items-center justify-center text-gray-400">
                No messages yet
              </div>
            ) : (
              messages.map((msg, index) => (
                <div key={index} className="bg-gray-100 rounded-xl px-4 py-3">
                  <p className="text-sm">
                    <strong className="text-blue-600">{msg.userId}</strong>
                    <span className="text-gray-700">: {msg.message}</span>
                  </p>
                </div>
              ))
            )}
          </div>

          {/* Input */}
          <div className="border-t bg-gray-50 p-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    sendMessage();
                  }
                }}
                placeholder="Type a message..."
                className="flex-1 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <button
                onClick={sendMessage}
                className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-95"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  export default App;
