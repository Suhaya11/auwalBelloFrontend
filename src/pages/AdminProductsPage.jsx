import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import FeedbackMessage from "../components/FeedbackMessage.jsx";
import ProductImage from "../components/ProductImage.jsx";
import StoreLayout from "../components/StoreLayout.jsx";
import { apiRequest } from "../lib/api.js";
import { formatNaira } from "../lib/currency.js";

function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    apiRequest("/api/products/")
      .then((result) => {
        if (isMounted) setProducts(Array.isArray(result) ? result : []);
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

  async function deleteProduct(product) {
    if (!window.confirm(`Delete "${product.title}"? This cannot be undone.`)) {
      return;
    }

    try {
      await apiRequest(`/api/products/${product._id}`, { method: "DELETE" });
      setProducts((current) => current.filter((item) => item._id !== product._id));
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <StoreLayout>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[1.5px] text-[#9b755a]">AUWAL MONOGRAM · PRODUCT MANAGEMENT</p>
          <h1 className="mt-2 font-serif text-4xl font-medium">Products</h1>
          <p className="mt-2 text-sm text-[#73766d]">Add, edit, or remove products from the shop.</p>
        </div>
        <Link
          className="rounded-md bg-green px-4 py-3 text-sm font-semibold text-white hover:bg-[#294a36]"
          to="/wannan_path_din_admin_ne/products/new"
        >
          Add product
        </Link>
      </div>
      <FeedbackMessage error={error} />
      {loading ? (
        <p className="py-10 text-center text-[#73766d]">Loading products…</p>
      ) : products.length === 0 ? (
        <p className="rounded-xl border border-[#e8e7df] bg-white p-8 text-center text-[#73766d]">
          No products found. Add the first one to get started.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article className="overflow-hidden rounded-xl border border-[#e8e7df] bg-white" key={product._id}>
              <ProductImage
                className="aspect-[4/3] w-full"
                images={product.images}
                title={product.title}
              />
              <div className="grid gap-2 p-4">
                <h2 className="font-serif text-xl font-medium">{product.title}</h2>
                <p className="line-clamp-2 text-sm text-[#73766d]">{product.description}</p>
                <p className="font-semibold text-green">
                  {formatNaira(product.price)}
                </p>
                <p className="text-xs capitalize text-[#73766d]">Status: {product.status}</p>
                <div className="mt-2 flex gap-2">
                  <Link
                    className="flex-1 rounded-md border border-[#cdd5ca] px-3 py-2 text-center text-sm font-medium text-green hover:bg-[#f5f7f3]"
                    to={`/wannan_path_din_admin_ne/products/${product._id}/edit`}
                  >
                    Edit
                  </Link>
                  <button
                    className="flex-1 rounded-md border border-[#e6c8c4] px-3 py-2 text-sm font-medium text-[#9a4b43] hover:bg-red-50"
                    type="button"
                    onClick={() => deleteProduct(product)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </StoreLayout>
  );
}

export default AdminProductsPage;
