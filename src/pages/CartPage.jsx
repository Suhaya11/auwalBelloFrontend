import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import FeedbackMessage from "../components/FeedbackMessage.jsx";
import StoreLayout from "../components/StoreLayout.jsx";
import { apiRequest } from "../lib/api.js";
import { formatNaira } from "../lib/currency.js";

function CartPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [error, setError] = useState("");

  const loadCart = useCallback(async () => {
    setError("");
    try {
      const cart = await apiRequest("/api/products/myOrders");
      setItems(cart?.orders || []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    apiRequest("/api/products/myOrders")
      .then((cart) => {
        if (isMounted) setItems(cart?.orders || []);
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

  async function removeItem(productId) {
    setError("");
    try {
      await apiRequest(`/api/products/myOrders/${productId}`, {
        method: "DELETE",
      });
      await loadCart();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function checkout() {
    setIsCheckingOut(true);
    setError("");
    try {
      await apiRequest("/api/products/order/checkout", { method: "PATCH" });
      navigate("/my-orders");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsCheckingOut(false);
    }
  }

  const total = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.qtt || 1),
    0,
  );

  return (
    <StoreLayout>
      <div className="mb-8">
        <p className="text-xs font-bold tracking-[1.5px] text-[#9b755a]">
          AUWAL MONOGRAM · YOUR CART
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium">Your cart</h1>
        <p className="mt-2 text-sm text-[#73766d]">
          Review your picks before placing your order.
        </p>
      </div>

      <FeedbackMessage error={error} />
      {loading ? (
        <p className="py-10 text-center text-[#73766d]">Loading your cart…</p>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-[#e8e7df] bg-white p-8 text-center">
          <p className="text-[#73766d]">Your cart is empty.</p>
          <Link
            className="mt-4 inline-block font-semibold text-green hover:underline"
            to="/"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
          <div className="grid content-start gap-3">
            {items.map((item) => (
              <article
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#e8e7df] bg-white p-5"
                key={`${item.productId}-${item.size}-${item.color}`}
              >
                <div>
                  <h2 className="font-serif text-xl font-medium">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#73766d]">
                    Size: {item.size || "adult"} · Quantity: {item.qtt || 1}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-green">
                    {formatNaira(
                      Number(item.price || 0) * Number(item.qtt || 1),
                    )}
                  </p>
                </div>
                <button
                  className="text-sm font-medium text-[#9a4b43] underline-offset-4 hover:underline"
                  type="button"
                  onClick={() => removeItem(item.productId)}
                >
                  Remove
                </button>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded-xl border border-[#e8e7df] bg-white p-5">
            <h2 className="font-serif text-2xl font-medium">Order summary</h2>
            <div className="mt-5 flex justify-between border-t border-[#e8e7df] pt-4 text-sm">
              <span>Total</span>
              <strong>{formatNaira(total)}</strong>
            </div>
            <button
              className="mt-5 h-11 w-full rounded-md bg-green text-sm font-semibold text-white hover:bg-[#294a36] disabled:opacity-60"
              type="button"
              onClick={checkout}
              disabled={isCheckingOut}
            >
              {isCheckingOut ? "Placing order…" : "Place order"}
            </button>
          </aside>
        </div>
      )}
    </StoreLayout>
  );
}

export default CartPage;
