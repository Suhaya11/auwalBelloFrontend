import { useCallback, useEffect, useState } from "react";
import FeedbackMessage from "../components/FeedbackMessage.jsx";
import StoreLayout from "../components/StoreLayout.jsx";
import { apiRequest } from "../lib/api.js";
import { formatNaira } from "../lib/currency.js";

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [notes, setNotes] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadOrders = useCallback(async () => {
    setError("");
    try {
      const result = await apiRequest("/api/checkouts/mine");
      setOrders(Array.isArray(result) ? result : []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    apiRequest("/api/checkouts/mine")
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

  async function cancelOrder(orderId) {
    try {
      await apiRequest(`/api/checkouts/cancel/${orderId}`, {
        method: "PATCH",
        body: JSON.stringify({ note: notes[orderId] || "" }),
      });
      await loadOrders();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <StoreLayout>
      <div className="mb-8">
        <p className="text-xs font-bold tracking-[1.5px] text-[#9b755a]">
          AUWAL MONOGRAM · YOUR ORDERS
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium">Your orders</h1>
        <p className="mt-2 text-sm text-[#73766d]">
          Track the orders you’ve placed with the store.
        </p>
      </div>
      <FeedbackMessage error={error} />
      {loading ? (
        <p className="py-10 text-center text-[#73766d]">Loading your orders…</p>
      ) : orders.length === 0 ? (
        <p className="rounded-xl border border-[#e8e7df] bg-white p-8 text-center text-[#73766d]">
          You haven’t placed an order yet.
        </p>
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <article
              className="rounded-xl border border-[#e8e7df] bg-white p-5"
              key={order._id}
            >
              <div className="flex flex-wrap justify-between gap-3">
                <h2 className="font-semibold">Order {order._id}</h2>
                <span className="rounded-full bg-[#edf0e9] px-3 py-1 text-xs font-semibold capitalize text-green">
                  {order.status}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#85877d]">
                Placed {new Date(order.createdAt).toLocaleString()}
              </p>
              <ul className="mt-4 grid gap-2">
                {order.products?.map((product, index) => (
                  <li
                    className="flex justify-between gap-3 text-sm"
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
                <p className="mt-3 rounded bg-[#f7f6f1] p-3 text-sm">
                  {order.note}
                </p>
              )}
              {order.status === "pending" && (
                <div className="mt-4 flex flex-wrap gap-2">
                  <input
                    className="min-w-48 flex-1 rounded-md border border-[#deded5] px-3 py-2 text-sm"
                    value={notes[order._id] || ""}
                    onChange={(event) =>
                      setNotes((current) => ({
                        ...current,
                        [order._id]: event.target.value,
                      }))
                    }
                    placeholder="Optional cancellation note"
                    aria-label="Cancellation note"
                  />
                  <button
                    className="rounded-md border border-[#d6aaa5] px-4 py-2 text-sm font-medium text-[#9a4b43] hover:bg-red-50"
                    type="button"
                    onClick={() => cancelOrder(order._id)}
                  >
                    Cancel order
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </StoreLayout>
  );
}

export default OrdersPage;
