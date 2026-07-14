import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { aiApi } from "../api/ai";

function AIAssistant({ problem, code, language }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef(null);

  // Reset the conversation whenever the user switches problems, so the
  // assistant's context doesn't get mixed across two different questions.
  useEffect(() => {
    setMessages([]);
  }, [problem?.id]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleSend = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isThinking) return;

    const nextMessages = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setIsThinking(true);

    try {
      const data = await aiApi.ask({
        problem,
        message: trimmed,
        history: messages, // history BEFORE this message
        code,
        language,
      });
      setMessages([...nextMessages, { role: "assistant", content: data.reply }]);
    } catch (err) {
      const msg = err?.response?.data?.msg || "Couldn't reach the assistant — try again.";
      toast.error(msg);
      setMessages(nextMessages); // drop back to just the user's message, no fake reply
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 && (
          <div className="bg-base-100 rounded-xl border border-base-300 p-4 text-sm text-base-content/70">
            Ask me anything about <span className="font-semibold text-base-content">{problem?.title}</span> —
            the approach, a hint, why your code isn't passing, or a full solution if you want one.
          </div>
        )}

        {messages.map((m, idx) => (
          <div key={idx} className={`chat ${m.role === "user" ? "chat-end" : "chat-start"}`}>
            <div
              className={`chat-bubble whitespace-pre-wrap text-sm ${
                m.role === "user" ? "chat-bubble-primary" : "bg-base-100 text-base-content border border-base-300"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}

        {isThinking && (
          <div className="chat chat-start">
            <div className="chat-bubble bg-base-100 text-base-content border border-base-300">
              <span className="loading loading-dots loading-sm"></span>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="p-3 border-t border-base-300 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about this problem…"
          disabled={isThinking}
          className="input input-bordered input-sm flex-1"
        />
        <button type="submit" disabled={isThinking || !input.trim()} className="btn btn-primary btn-sm">
          Ask
        </button>
      </form>
    </div>
  );
}

export default AIAssistant;
