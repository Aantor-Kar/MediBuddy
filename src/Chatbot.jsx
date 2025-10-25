import Navbar from "./components/Navbar.jsx";
import "./index1.css";
import styles from "./components/ScopedChatbot.module.css";
import { useState, useEffect, useRef } from "react";

// Define the message type
/**
 * @typedef {{ sender: string; text: string }} Message
 */

function Chatbot() {
  useEffect(() => {
    // Update favicon
    const faviconUrl = "/chatbot.svg";
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement("link");
      if (link instanceof HTMLLinkElement) {
        link.rel = "icon";
        document.head.appendChild(link);
        link.type = "image/svg+xml";
        link.href = faviconUrl;
      }
    } else if (link instanceof HTMLLinkElement) {
      link.type = "image/svg+xml";
      link.href = faviconUrl;
    }
    document.title = "MediBuddy: Your Personal Mental Health Assistant";
  }, []);

  // Initialize with a sample message to help type inference
  const [messages, setMessages] = useState([
    { sender: "", text: "" }
  ]);
  const [input, setInput] = useState("");

  // Ref for auto-scrolling
  const messagesEndRef = useRef(null);


  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Clear dummy message on mount
  useEffect(() => {
    setMessages([]);
  }, []);

  const sendMessage = async () => {
    if (!input.trim()) return;

    // Add user message to UI
    const newMessages = [...messages, { sender: "User", text: input }];
    setMessages(newMessages);

    try {
      const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      if (!response.body) {
        setMessages([
          ...newMessages,
          { sender: "AI", text: "Error: No response body from server" },
        ]);
        setInput("");
        return;
      }

      // Stream the response and update the AI message in real time
      const reader = response.body.getReader();
      let aiText = "";
      // Add an empty AI message first
      setMessages([...newMessages, { sender: "AI", text: "" }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = new TextDecoder().decode(value);
        aiText += chunk;
        setMessages(prevMsgs => {
          // Update the last message (AI) with the new text
          const updated = [...prevMsgs];
          updated[updated.length - 1] = { sender: "AI", text: aiText };
          return updated;
        });
      }
    } catch (err) {
      setMessages([
        ...newMessages,
        { sender: "AI", text: "Error: Could not connect to backend" },
      ]);
    }

    setInput("");
  };

  return (
    <>
      <div className={styles.root}>
        <div className="header1">
          <div className="brand1">
            <img src="chatbot.svg" alt="" className="badge1" />
            <h1 className="text-[24px] brand1">MediBuddy ChatBot</h1>
          </div>
        </div>
        <Navbar />
        <div
          style={{
            padding: "20px",
            maxWidth: "100vw",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              height: "65vh",
              overflowY: "scroll",
            }}
          >
            {messages.map((msg, idx) => (
              <div key={idx} style={{ margin: "5px 0" }}>
                <b>{msg.sender}: </b>
                {msg.text}
              </div>
            ))}
            {/* Dummy div for auto-scroll */}
            <div ref={messagesEndRef} />
          </div>
          <div style={{ marginTop: "10px" }}>
            <form
              method="post"
              onSubmit={e => {
                e.preventDefault();
                sendMessage();
              }}
              style={{ display: "flex", alignItems: "center" }}
            >
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                style={{ width: "80%", padding: "10px", backgroundColor: "#f0f0f0", border: "1px solid #ccc" }}
              />
              <button
                type="submit"
                style={{ width: "18%", padding: "10px", backgroundColor: "#4CAF50", color: "white", border: "none", marginLeft: "2%" }}
              >
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Chatbot;
