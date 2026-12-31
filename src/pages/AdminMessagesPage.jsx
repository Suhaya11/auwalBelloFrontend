import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import FeedbackMessage from "../components/FeedbackMessage.jsx";
import StoreLayout from "../components/StoreLayout.jsx";
import { apiRequest } from "../lib/api.js";

function AdminMessagesPage() {
  const { userId } = useParams();
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);

  const loadConversations = useCallback(async () => {
    setError("");
    try {
      const result = await apiRequest("/api/messages/conversations");
      setConversations(Array.isArray(result) ? result : []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadMessages = useCallback(async () => {
    if (!userId) return;
    setError("");
    try {
      const result = await apiRequest(`/api/messages/user/${userId}`);
      setMessages(Array.isArray(result) ? result.filter(Boolean) : []);
    } catch (requestError) {
      setError(requestError.message);
    }
  }, [userId]);

  useEffect(() => {
    let isMounted = true;
    apiRequest("/api/messages/conversations")
      .then((result) => {
        if (isMounted) setConversations(Array.isArray(result) ? result : []);
      })
      .catch((requestError) => {
        if (isMounted) setError(requestError.message);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!userId) return;
    let isMounted = true;
    apiRequest(`/api/messages/user/${userId}`)
      .then((result) => {
        if (isMounted) setMessages(Array.isArray(result) ? result.filter(Boolean) : []);
      })
      .catch((requestError) => {
        if (isMounted) setError(requestError.message);
      });
    return () => {
      isMounted = false;
    };
  }, [userId]);

  async function sendReply(event) {
    event.preventDefault();
    const reply = text.trim();
    if (reply.length < 2) {
      setError("Messages need at least 2 characters.");
      return;
    }

    setIsSending(true);
    setError("");
    try {
      await apiRequest(`/api/messages/byAdmin/${userId}`, {
        method: "PATCH",
        body: JSON.stringify({ text: reply }),
      });
      setText("");
      await loadMessages();
      await loadConversations();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSending(false);
    }
  }

  if (!userId) {
    return (
      <StoreLayout>
        <div className="mb-8">
          <p className="text-xs font-bold tracking-[1.5px] text-[#9b755a]">AUWAL MONOGRAM · CUSTOMER CARE</p>
          <h1 className="mt-2 font-serif text-4xl font-medium">Customer messages</h1>
        </div>
        <FeedbackMessage error={error} />
        {loading ? (
          <p className="py-10 text-center text-[#73766d]">Loading conversations…</p>
        ) : conversations.length === 0 ? (
          <p className="rounded-xl border border-[#e8e7df] bg-white p-8 text-center text-[#73766d]">
            No customer conversations yet.
          </p>
        ) : (
          <div className="grid gap-3">
            {conversations.map((conversation) => (
              <Link
                className="rounded-xl border border-[#e8e7df] bg-white p-5 no-underline hover:border-[#b7c4b2]"
                key={conversation.conversationId}
                to={`/wannan_path_din_admin_ne/messages/${conversation.userId}`}
              >
                <div className="flex flex-wrap justify-between gap-2">
                  <h2 className="font-semibold text-ink">{conversation.username}</h2>
                  <time className="text-xs text-[#85877d]">
                    {conversation.lastMessageAt
                      ? new Date(conversation.lastMessageAt).toLocaleString()
                      : ""}
                  </time>
                </div>
                <p className="mt-2 line-clamp-2 text-sm text-[#73766d]">
                  {conversation.lastMessage ? (
                    <>
                      <span className="font-semibold text-ink">
                        {conversation.lastMessageBy === "admin"
                          ? "You sent: "
                          : "Customer sent: "}
                      </span>
                      {conversation.lastMessage}
                    </>
                  ) : (
                    "No messages"
                  )}
                </p>
              </Link>
            ))}
          </div>
        )}
      </StoreLayout>
    );
  }

  const selectedConversation = conversations.find(
    (conversation) => conversation.userId === userId,
  );

  return (
    <StoreLayout>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold tracking-[1.5px] text-[#9b755a]">AUWAL MONOGRAM · CUSTOMER CARE</p>
          <h1 className="mt-2 font-serif text-4xl font-medium">
            {selectedConversation?.username || "Customer conversation"}
          </h1>
        </div>
        <Link className="text-sm font-medium text-green hover:underline" to="/wannan_path_din_admin_ne/messages">
          All conversations
        </Link>
      </div>
      <FeedbackMessage error={error} />
      <section className="rounded-xl border border-[#e8e7df] bg-white p-4 sm:p-6">
        <div className="grid max-h-[55vh] min-h-56 content-start gap-3 overflow-y-auto">
          {messages.map((message) => (
            <article
              className={`max-w-[85%] rounded-lg p-3 text-sm leading-6 ${
                message.by === "admin"
                  ? "ml-auto bg-[#343d37] text-white"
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
            <p className="text-sm text-[#73766d]">No messages in this conversation yet.</p>
          )}
        </div>
        <form className="mt-5 grid gap-3 border-t border-[#e8e7df] pt-4" onSubmit={sendReply}>
          <label className="grid gap-2 text-sm font-medium" htmlFor="reply-text">
            Reply to customer
            <textarea
              className="min-h-24 resize-y rounded-md border border-[#deded5] p-3 text-sm"
              id="reply-text"
              maxLength={2000}
              minLength={2}
              value={text}
              onChange={(event) => setText(event.target.value)}
              required
            />
          </label>
          <button className="h-10 justify-self-end rounded-md bg-green px-5 text-sm font-semibold text-white disabled:opacity-60" type="submit" disabled={isSending}>
            {isSending ? "Sending…" : "Send reply"}
          </button>
        </form>
      </section>
    </StoreLayout>
  );
}

export default AdminMessagesPage;
