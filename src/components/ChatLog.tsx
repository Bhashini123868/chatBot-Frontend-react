import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { FaRobot } from "react-icons/fa";

interface ChatMessage {
  sender: "user" | "bot";
  content: string;
}

const ChatLog: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = { sender: "user", content: input };
    setMessages(prev => [...prev, userMessage]);

    try {
      const response = await axios.post("http://127.0.0.1:8000/api/ask/", {
        message: input,
      });

      if (response.data && response.data.reply) {
        const botMessage: ChatMessage = { sender: "bot", content: response.data.reply };
        setMessages(prev => [...prev, botMessage]);
      } else {
        const botMessage: ChatMessage = { sender: "bot", content: "No reply from server." };
        setMessages(prev => [...prev, botMessage]);
      }
    } catch (error) {
      console.error(error);
      const errorMsg: ChatMessage = { sender: "bot", content: "Error: Could not reach server." };
      setMessages(prev => [...prev, errorMsg]);
    }

    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Closed FAB (robot) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open chat"
          className="w-16 h-16 rounded-full flex items-center justify-center shadow-xl transform transition-transform duration-150"
          style={{
            background: "linear-gradient(135deg,#7c3aed,#ec4899)",
            color: "#fff",
            boxShadow: "0 10px 30px rgba(124,58,237,0.22)",
          }}
        >
          <FaRobot size={24} />
        </button>
      )}

      {/* Open chat card */}
      {isOpen && (
        <div
          className="w-80 h-[500px] rounded-lg flex flex-col overflow-hidden"
          style={{
            background: "linear-gradient(180deg,#ffffff,#fff7fb)",
            boxShadow: "0 14px 40px rgba(124,58,237,0.12)",
            border: "1px solid rgba(124,58,237,0.06)",
          }}
        >
          {/* Header */}
          <div
            className="flex justify-between items-center p-2 text-white"
            style={{
              background: "linear-gradient(90deg,#7c3aed,#ec4899)",
            }}
          >
            <span className="font-semibold">Chatbot</span>
            <button
              onClick={() => setIsOpen(false)}
              className="font-bold text-white px-2 py-1 rounded"
              style={{ background: "transparent" }}
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          {/* Messages area */}
          <div className="flex-1 overflow-y-auto p-3" style={{ background: "#fff7fb" }}>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`mb-3 flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className="px-4 py-2 rounded-lg max-w-xs break-words"
                  style={
                    msg.sender === "user"
                      ? {
                          background: "linear-gradient(90deg,#7c3aed,#ec4899)",
                          color: "#fff",
                          boxShadow: "0 8px 20px rgba(124,58,237,0.12)",
                          borderBottomRightRadius: "6px",
                        }
                      : {
                          background: "#fff1f7",
                          color: "#1f2937",
                          border: "1px solid rgba(124,58,237,0.04)",
                          borderBottomLeftRadius: "6px",
                        }
                  }
                >
                  {msg.content}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input area */}
          <div className="flex gap-2 p-3 border-t" style={{ borderTop: "1px solid rgba(124,58,237,0.06)", background: "#fff" }}>
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendMessage()}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 rounded-md outline-none"
              style={{
                border: "1px solid rgba(15,23,42,0.06)",
                boxShadow: "none",
              }}
              onFocus={(e) => {
                (e.target as HTMLInputElement).style.boxShadow = "0 0 0 6px rgba(124,58,237,0.08)";
                (e.target as HTMLInputElement).style.borderColor = "rgba(124,58,237,0.4)";
              }}
              onBlur={(e) => {
                (e.target as HTMLInputElement).style.boxShadow = "none";
                (e.target as HTMLInputElement).style.borderColor = "rgba(15,23,42,0.06)";
              }}
            />
            <button
              onClick={sendMessage}
              className="px-4 py-2 rounded-md font-semibold transition-transform duration-150"
              style={{
                background: "linear-gradient(90deg,#7c3aed,#ec4899)",
                color: "#fff",
                boxShadow: "0 8px 20px rgba(124,58,237,0.12)",
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatLog;