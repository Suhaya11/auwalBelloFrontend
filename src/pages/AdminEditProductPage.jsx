import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import FeedbackMessage from "../components/FeedbackMessage.jsx";
import StoreLayout from "../components/StoreLayout.jsx";
import { apiRequest } from "../lib/api.js";

function AdminEditProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [images, setImages] = useState("");
  const [sizes, setSizes] = useState("");
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    apiRequest("/api/products/")
      .then((items) => {
        const found = items.find((item) => item._id === id);
        if (!found) throw new Error("Product not found.");
        if (!isMounted) return;
        setProduct(found);
        setImages((found.images || []).join("\n"));
        setSizes((found.sizes || []).join(", "));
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
  }, [id]);

  async function saveProduct(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setIsSaving(true);
    setError("");
    try {
      await apiRequest(`/api/products/${id}`, {
        method: "PATCH",
        body: JSON.stringify({
          title: formData.get("title"),
          description: formData.get("description"),
          price: Number(formData.get("price")),
          images: images.split("\n").map((item) => item.trim()).filter(Boolean),
          sizes: sizes.split(",").map((item) => item.trim()).filter(Boolean),
        }),
      });
      navigate("/wannan_path_din_admin_ne/products");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <StoreLayout>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold tracking-[1.5px] text-[#9b755a]">AUWAL MONOGRAM · PRODUCT MANAGEMENT</p>
          <h1 className="mt-2 font-serif text-4xl font-medium">Edit product</h1>
        </div>
        <Link className="text-sm font-medium text-green hover:underline" to="/wannan_path_din_admin_ne/products">
          Back to products
        </Link>
      </div>
      <FeedbackMessage error={error} />
      {loading ? (
        <p className="py-10 text-center text-[#73766d]">Loading product…</p>
      ) : product ? (
        <form className="grid max-w-3xl gap-5 rounded-xl border border-[#e8e7df] bg-white p-5 sm:p-8" onSubmit={saveProduct}>
          <label className="grid gap-2 text-sm font-medium" htmlFor="edit-title">
            Product name
            <input className="h-11 rounded-md border border-[#deded5] px-3" id="edit-title" name="title" defaultValue={product.title} required />
          </label>
          <label className="grid gap-2 text-sm font-medium" htmlFor="edit-description">
            Description
            <textarea className="min-h-32 rounded-md border border-[#deded5] p-3" id="edit-description" name="description" minLength="10" maxLength="200" defaultValue={product.description} required />
          </label>
          <label className="grid gap-2 text-sm font-medium" htmlFor="edit-price">
            Price (NGN)
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#74776e]">
                ₦
              </span>
              <input className="h-11 w-full rounded-md border border-[#deded5] pl-7 pr-3" id="edit-price" name="price" type="number" min="0.01" step="0.01" defaultValue={product.price} required />
            </div>
          </label>
          <label className="grid gap-2 text-sm font-medium" htmlFor="edit-images">
            Image references (one URL or <code>gridfs:&lt;id&gt;</code> per line)
            <textarea className="min-h-24 rounded-md border border-[#deded5] p-3 font-mono text-xs" id="edit-images" value={images} onChange={(event) => setImages(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-medium" htmlFor="edit-sizes">
            Sizes (comma separated)
            <input className="h-11 rounded-md border border-[#deded5] px-3" id="edit-sizes" value={sizes} onChange={(event) => setSizes(event.target.value)} />
          </label>
          <button className="h-11 rounded-md bg-green px-5 text-sm font-semibold text-white hover:bg-[#294a36] disabled:opacity-60" type="submit" disabled={isSaving}>
            {isSaving ? "Saving…" : "Save changes"}
          </button>
        </form>
      ) : null}
    </StoreLayout>
  );
}

export default AdminEditProductPage;
