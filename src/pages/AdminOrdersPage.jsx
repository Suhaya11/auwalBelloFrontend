import { useEffect, useState } from "react";
import FeedbackMessage from "../components/FeedbackMessage.jsx";
import StoreLayout from "../components/StoreLayout.jsx";
import { apiRequest } from "../lib/api.js";
import { formatNaira } from "../lib/currency.js";

const availableActions = ["paid", "completed", "declined"];

function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [notes, setNotes] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [savingOrderId, setSavingOrderId] = useState("");

  useEffect(() => {
    let isMounted = true;
    apiRequest("/api/checkouts/")
      .then((result) => {
        if (isMounted) setOrders(Array.isArray(result) ? result : []);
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

  async function updateOrder(order, action) {
    setSavingOrderId(order._id);
    setError("");
    try {
      const updated = await apiRequest(
        `/api/checkouts/${action}/${order._id}`,
        {
          method: "PATCH",
          body: JSON.stringify({ note: notes[order._id] || "" }),
        },
      );
      setOrders((current) =>
        current.map((item) => (item._id === order._id ? updated : item)),
      );
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSavingOrderId("");
    }
  }

  return (
    <StoreLayout>
      <div className="mb-8">
        <p className="text-xs font-bold tracking-[1.5px] text-[#9b755a]">
          AUWAL MONOGRAM · ORDER DESK
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium">
          Customer orders
        </h1>
        <p className="mt-2 text-sm text-[#73766d]">
          Review new orders and update their status.
        </p>
      </div>
      <FeedbackMessage error={error} />
      {loading ? (
        <p className="py-10 text-center text-[#73766d]">Loading orders…</p>
      ) : orders.length === 0 ? (
        <p className="rounded-xl border border-[#e8e7df] bg-white p-8 text-center text-[#73766d]">
          No orders have been placed.
        </p>
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <article
              className="rounded-xl border border-[#e8e7df] bg-white p-5"
              key={order._id}
            >
              <div className="flex flex-wrap justify-between gap-3">
                <div>
                  <h2 className="font-semibold">Order {order._id}</h2>
                  <p className="mt-1 text-xs text-[#85877d]">
                    Customer ID: {order.userId} ·{" "}
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <span className="h-fit rounded-full bg-[#edf0e9] px-3 py-1 text-xs font-semibold capitalize text-green">
                  {order.status}
                </span>
              </div>
              <ul className="mt-4 grid gap-2 border-t border-[#e8e7df] pt-4">
                {order.products?.map((product, index) => (
                  <li
                    className="flex flex-wrap justify-between gap-3 text-sm"
                    key={`${product.productId}-${index}`}
                  >
                    <span>
                      {product.title} · {product.size} · ×{product.qtt}
                    </span>
                    <span>
                      {formatNaira(
                        Number(product.price || 0) * Number(product.qtt || 1)
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              {order.note && (
                <p className="mt-3 bg-[#f7f6f1] p-3 text-sm">{order.note}</p>
              )}
              {!["cancelled", "declined", "completed"].includes(
                order.status,
              ) && (
                <div className="mt-4 grid gap-3">
                  <label className="grid gap-2 text-sm font-medium">
                    Note for the customer
                    <textarea
                      className="min-h-20 rounded-md border border-[#deded5] p-3 text-sm"
                      value={notes[order._id] || ""}
                      onChange={(event) =>
                        setNotes((current) => ({
                          ...current,
                          [order._id]: event.target.value,
                        }))
                      }
                    />
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {availableActions.map((action) => (
                      <button
                        className={`rounded-md px-4 py-2 text-sm font-semibold capitalize disabled:opacity-60 ${
                          action === "declined"
                            ? "border border-[#e6c8c4] text-[#9a4b43] hover:bg-red-50"
                            : "bg-green text-white hover:bg-[#294a36]"
                        }`}
                        key={action}
                        type="button"
                        disabled={savingOrderId === order._id}
                        onClick={() => updateOrder(order, action)}
                      >
                        {savingOrderId === order._id
                          ? "Saving…"
                          : `Mark ${action}`}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </StoreLayout>
  );
}

export default AdminOrdersPage;
