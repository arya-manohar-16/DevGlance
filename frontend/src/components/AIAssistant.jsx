import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { aiApi } from "../api/ai";
import { Send } from "lucide-react";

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
  const textareaRef = useRef(null);
  const MAX_TEXTAREA_HEIGHT = 160; // px — grows up to this, then scrolls internally

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, MAX_TEXTAREA_HEIGHT)}px`;
  }, [input]);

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
      setMessages([
        ...nextMessages,
        { role: "assistant", content: data.reply },
      ]);
    } catch (err) {
      const msg =
        err?.response?.data?.msg || "Couldn't reach the assistant — try again.";
      toast.error(msg);
      setMessages(nextMessages); // drop back to just the user's message, no fake reply
    } finally {
      setIsThinking(false);
    }
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend(e);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 && (
          <div className="bg-base-100 rounded-xl border border-base-300 p-4 text-sm text-base-content/70">
            Ask me anything about{" "}
            <span className="font-semibold text-base-content">
              {problem?.title}
            </span>{" "}
            — the approach, a hint, why your code isn't passing, or a full
            solution if you want one.
          </div>
        )}

        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`chat ${m.role === "user" ? "chat-end" : "chat-start"}`}
          >
            <div
              className={`chat-bubble whitespace-pre-wrap text-sm ${
                m.role === "user"
                  ? "chat-bubble-primary"
                  : "bg-base-100 text-base-content border border-base-300"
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

      <form
        onSubmit={handleSend}
        className="p-3 border-t border-base-300 flex gap-2 items-end"
      >
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about this problem… (Shift+Enter for a new line)"
          disabled={isThinking}
          rows={1}
          className="textarea textarea-bordered textarea-sm flex-1 resize-none leading-relaxed whitespace-pre-wrap overflow-y-auto"
          style={{ maxHeight: `${MAX_TEXTAREA_HEIGHT}px` }}
        />
        <button
          type="submit"
          disabled={isThinking || !input.trim()}
          className="group btn btn-base border-info btn-sm flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-info hover:text-black transition-all duration-200 "
        >
          <Send className="w-4 h-4 text-info group-hover:text-black" />
        </button>
      </form>
    </div>
  );
}

export default AIAssistant;
