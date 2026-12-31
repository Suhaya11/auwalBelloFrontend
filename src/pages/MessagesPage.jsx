import { useCallback, useEffect, useState } from "react";
import FeedbackMessage from "../components/FeedbackMessage.jsx";
import StoreLayout from "../components/StoreLayout.jsx";
import { apiRequest } from "../lib/api.js";

function MessagesPage() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);

  const loadMessages = useCallback(async () => {
    setError("");
    try {
      const result = await apiRequest("/api/messages/");
      setMessages(Array.isArray(result) ? result : []);
    } catch (requestError) {
      setError(requestError.message);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    apiRequest("/api/messages/")
      .then((result) => {
        if (isMounted) setMessages(Array.isArray(result) ? result : []);
      })
      .catch((requestError) => {
        if (isMounted) setError(requestError.message);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  async function sendMessage(event) {
    event.preventDefault();
    const message = text.trim();
    if (message.length < 2) {
      setError("Messages need at least 2 characters.");
      return;
    }

    setIsSending(true);
    setError("");
    try {
      await apiRequest("/api/messages/", {
        method: "PATCH",
        body: JSON.stringify({ text: message }),
      });
      setText("");
      await loadMessages();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <StoreLayout>
      <div className="mb-8">
        <p className="text-xs font-bold tracking-[1.5px] text-[#9b755a]">AUWAL MONOGRAM · CUSTOMER CARE</p>
        <h1 className="mt-2 font-serif text-4xl font-medium">Message the store</h1>
        <p className="mt-2 text-sm text-[#73766d]">Ask a question or follow up about an order.</p>
      </div>
      <FeedbackMessage error={error} />
      <section className="rounded-xl border border-[#e8e7df] bg-white p-4 sm:p-6">
        <div className="grid max-h-[55vh] min-h-56 content-start gap-3 overflow-y-auto">
          {messages.map((message) => (
            <article
              className={`max-w-[85%] rounded-lg p-3 text-sm leading-6 ${
                message.by === "user"
                  ? "ml-auto bg-green text-white"
                  : "mr-auto bg-[#f1f0e9] text-ink"
              }`}
              key={message._id}
            >
              <p className="whitespace-pre-wrap">{message.text}</p>
              <time className="mt-1 block text-[10px] opacity-70">
                {message.time ? new Date(message.time).toLocaleString() : ""}
              </time>
            </article>
          ))}
          {messages.length === 0 && (
            <p className="text-sm text-[#73766d]">No messages yet. Send us a note.</p>
          )}
        </div>
        <form className="mt-5 grid gap-3 border-t border-[#e8e7df] pt-4" onSubmit={sendMessage}>
          <label className="grid gap-2 text-sm font-medium" htmlFor="message-text">
            Your message
            <textarea
              className="min-h-24 resize-y rounded-md border border-[#deded5] p-3 text-sm outline-none focus:border-green"
              id="message-text"
              maxLength={2000}
              minLength={2}
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="Write a message (up to 2,000 characters)"
              required
            />
          </label>
          <button
            className="h-10 justify-self-end rounded-md bg-green px-5 text-sm font-semibold text-white hover:bg-[#294a36] disabled:opacity-60"
            type="submit"
            disabled={isSending}
          >
            {isSending ? "Sending…" : "Send message"}
          </button>
        </form>
      </section>
    </StoreLayout>
  );
}

export default MessagesPage;
