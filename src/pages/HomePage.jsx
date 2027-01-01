import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import FeedbackMessage from "../components/FeedbackMessage.jsx";
import ProductImage from "../components/ProductImage.jsx";
import StoreLayout from "../components/StoreLayout.jsx";
import { apiRequest } from "../lib/api.js";

const clothingSizes = ["adult", "tenager", "boy", "infant"];

function ProductCard({ product }) {
  const navigate = useNavigate();
  const [size, setSize] = useState("adult");
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  async function addToCart() {
    setError("");
    setAdded(false);

    try {
      await apiRequest(`/api/products/addToCart/${product._id}`, {
        method: "PATCH",
        body: JSON.stringify({ qtt: quantity, size, color: "default" }),
      });
      setAdded(true);
    } catch (requestError) {
      if (requestError.message.includes("401")) {
        navigate("/login");
        return;
      }
      setError(requestError.message);
    }
  }

  return (
    <article className="overflow-hidden rounded-xl border border-[#e8e7df] bg-white">
      <ProductImage
        className="aspect-[4/3] w-full"
        images={product.images}
        title={product.title}
      />
      <div className="grid gap-3 p-4">
        <div>
          <h2 className="font-serif text-xl font-medium">{product.title}</h2>
          <p className="mt-1 line-clamp-3 text-sm leading-6 text-[#73766d]">
            {product.description}
          </p>
        </div>
        <p className="text-lg font-semibold text-green">
          {Number(product.price).toLocaleString(undefined, {
            style: "currency",
            currency: "NGN",
          })}
        </p>
        {product.sizes?.length > 0 && (
          <p className="text-xs text-[#73766d]">
            Available sizes: {product.sizes.join(", ")}
          </p>
        )}
        <div className="grid grid-cols-[1fr_90px] gap-2">
          <label className="grid gap-1 text-xs font-medium text-[#5e6259]">
            Size
            <select
              className="h-10 rounded-md border border-[#deded5] px-2 text-sm"
              value={size}
              onChange={(event) => setSize(event.target.value)}
            >
              {clothingSizes.map((itemSize) => (
                <option key={itemSize} value={itemSize}>
                  {itemSize}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-xs font-medium text-[#5e6259]">
            Quantity
            <input
              className="h-10 rounded-md border border-[#deded5] px-2 text-sm"
              type="number"
              min="1"
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
            />
          </label>
        </div>
        <button
          className="h-10 rounded-md bg-green px-4 text-sm font-semibold text-white hover:bg-[#294a36]"
          type="button"
          onClick={addToCart}
        >
          Add to cart
        </button>
        <FeedbackMessage error={error}>
          {added ? "Added to your cart." : null}
        </FeedbackMessage>
      </div>
    </article>
  );
}

function HomePage() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    apiRequest("/api/products/")
      .then((items) => {
        if (isMounted) setProducts(Array.isArray(items) ? items : []);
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

  const availableProducts = products.filter(
    (product) => product.status !== "sold",
  );

  return (
    <StoreLayout>
      <section className="mb-10 rounded-2xl bg-[#e8ebe1] px-6 py-10 sm:px-10 sm:py-14">
        <p className="text-xs font-bold tracking-[1.7px] text-green">
          AUWAL MONOGRAM · EVERYDAY STYLE
        </p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="max-w-2xl font-serif text-4xl font-medium leading-tight tracking-tight sm:text-6xl">
              Wear your mark.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#6b7065]">
              Discover thoughtful pieces that bring a personal touch to everyday
              style.
            </p>
          </div>
          <a
            className="rounded-md bg-green px-5 py-3 text-sm font-semibold text-white hover:bg-[#294a36]"
            href="#collection"
          >
            Explore the collection
          </a>
        </div>
      </section>

      <div
        id="collection"
        className="mb-5 flex flex-wrap items-end justify-between gap-3"
      >
        <div>
          <p className="text-xs font-bold tracking-[1.4px] text-[#9b755a]">
            THE COLLECTION
          </p>
          <h2 className="mt-1 font-serif text-3xl font-medium">
            Shop available products
          </h2>
        </div>
        <Link
          className="text-sm font-medium text-green underline-offset-4 hover:underline"
          to="/my-cart"
        >
          View your cart
        </Link>
      </div>

      {error && <FeedbackMessage error>{error}</FeedbackMessage>}
      {loading && (
        <p className="py-12 text-center text-[#73766d]">Loading products…</p>
      )}
      {!loading && !error && availableProducts.length === 0 && (
        <p className="rounded-xl bg-white p-8 text-center text-[#73766d]">
          There are no products available right now. Check back soon.
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {availableProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </StoreLayout>
  );
}

export default HomePage;
