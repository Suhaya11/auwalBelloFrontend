import { useState } from "react";
import { useNavigate } from "react-router-dom";
import StoreLayout from "../components/StoreLayout.jsx";
import { apiRequest } from "../lib/api.js";

// Keep image uploads small enough for the server to process safely.
const MAX_IMAGE_FILE_BYTES = 5 * 1024 * 1024;
const MAX_TOTAL_IMAGE_BYTES = 7 * 1024 * 1024;

function readImageAsDataUrl(file) {
  // This data URL is only for the local preview; submission sends the original File.
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error(`Could not read image "${file.name}".`));
      }
    };

    reader.onerror = () => {
      reject(reader.error || new Error(`Could not read image "${file.name}".`));
    };

    reader.readAsDataURL(file);
  });
}

function ImagePreview({ src, index }) {
  const [failedSrc, setFailedSrc] = useState("");

  if (!src) {
    return (
      <div className="grid aspect-[4/3] place-items-center rounded-md bg-[#f0efe8] text-xs text-[#85877d]">
        Image preview
      </div>
    );
  }

  if (failedSrc === src) {
    return (
      <div className="grid aspect-[4/3] place-items-center rounded-md bg-[#f0efe8] px-3 text-center text-xs text-[#85877d]">
        Could not preview the selected file.
      </div>
    );
  }

  return (
    <img
      className="aspect-[4/3] w-full rounded-md bg-[#f0efe8] object-cover"
      src={src}
      alt={`Product image ${index + 1} preview`}
      onError={() => setFailedSrc(src)}
    />
  );
}

function AdminAddProductPage() {
  const navigate = useNavigate();
  const [images, setImages] = useState([]);
  const [sizes, setSizes] = useState([""]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isProcessingImages, setIsProcessingImages] = useState(false);
  const [status, setStatus] = useState(null);

  function updateListItem(setList, index, value) {
    setList((items) =>
      items.map((item, itemIndex) => (itemIndex === index ? value : item)),
    );
  }

  function addListItem(setList) {
    setList((items) => [...items, ""]);
  }

  function removeListItem(setList, index) {
    setList((items) => items.filter((_, itemIndex) => itemIndex !== index));
  }

  async function handleImageSelection(event) {
    const input = event.currentTarget;
    const selectedFiles = Array.from(input.files || []);

    if (selectedFiles.length === 0) return;

    let totalBytes = images.reduce((total, image) => total + image.size, 0);
    const acceptedFiles = [];
    const rejectedFiles = [];

    for (const file of selectedFiles) {
      if (!file.type.startsWith("image/")) {
        rejectedFiles.push(`${file.name} is not an image.`);
        continue;
      }

      if (file.size === 0) {
        rejectedFiles.push(`${file.name} is empty.`);
        continue;
      }

      if (file.size > MAX_IMAGE_FILE_BYTES) {
        rejectedFiles.push(`${file.name} is larger than 5 MB.`);
        continue;
      }

      if (totalBytes + file.size > MAX_TOTAL_IMAGE_BYTES) {
        rejectedFiles.push(`${file.name} would take the total above 7 MB.`);
        continue;
      }

      totalBytes += file.size;
      acceptedFiles.push(file);
    }

    try {
      setIsProcessingImages(true);
      const newImages = await Promise.all(
        acceptedFiles.map(async (file) => ({
          name: file.name,
          size: file.size,
          dataUrl: await readImageAsDataUrl(file),
          file,
        })),
      );

      if (newImages.length > 0) {
        setImages((currentImages) => [...currentImages, ...newImages]);
      }

      if (rejectedFiles.length > 0) {
        setStatus({
          type: "error",
          message: rejectedFiles.join(" "),
        });
      } else {
        setStatus(null);
      }
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error ? error.message : "Could not read the selected images.",
      });
    } finally {
      setIsProcessingImages(false);
      // Clearing the picker lets you choose the same file again if needed.
      input.value = "";
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const productRequest = new FormData();
    productRequest.append("title", String(formData.get("title")).trim());
    productRequest.append(
      "description",
      String(formData.get("description")).trim(),
    );
    productRequest.append("price", String(Number(formData.get("price"))));
    productRequest.append(
      "sizes",
      JSON.stringify(sizes.map((size) => size.trim()).filter(Boolean)),
    );
    images.forEach((image) => {
      // Send raw file bytes as multipart data, not the preview data URL.
      productRequest.append("images", image.file, image.name);
    });

    setIsSubmitting(true);
    setStatus(null);

    try {
      const savedProduct = await apiRequest("/api/products/", {
        method: "POST",
        body: productRequest,
      });
      if (!savedProduct || typeof savedProduct._id !== "string") {
        setStatus({
          type: "error",
          message:
            "The server did not confirm that the product was saved (no product ID was returned).",
        });
        return;
      }

      setStatus({
        type: "success",
        message: `Product saved. ID: ${savedProduct._id}`,
      });
      navigate("/wannan_path_din_admin_ne/products");
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <StoreLayout>
      <section className="rounded-xl border border-[#e8e7df] bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-8">
            <p className="mb-2 text-xs font-bold tracking-[1.5px] text-[#9b755a] uppercase">
              AUWAL MONOGRAM · PRODUCT MANAGEMENT
            </p>
            <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">
              Add a product
            </h1>
            <p className="mt-2 text-sm leading-6 text-[#74776e]">
              Add product details, images from your device, and available sizes.
            </p>
          </div>

          <form className="grid gap-7" onSubmit={handleSubmit}>
            <section className="grid gap-5" aria-labelledby="details-heading">
              <h2
                className="border-b border-[#e8e7df] pb-3 text-sm font-semibold"
                id="details-heading"
              >
                Product details
              </h2>

              <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_160px]">
                <label className="grid gap-2 text-sm font-medium" htmlFor="title">
                  Product name
                  <input
                    className="h-11 rounded-md border border-[#deded5] px-3 text-sm outline-none focus:border-green focus:ring-2 focus:ring-green/15"
                    id="title"
                    name="title"
                    placeholder="e.g. Everyday linen shirt"
                    required
                  />
                </label>

                <label className="grid gap-2 text-sm font-medium" htmlFor="price">
                  Price
                  <div className="relative">
                    <span className="absolute top-1/2 left-3 -translate-y-1/2 text-sm text-[#74776e]">
                      $
                    </span>
                    <input
                      className="h-11 w-full rounded-md border border-[#deded5] pr-3 pl-7 text-sm outline-none focus:border-green focus:ring-2 focus:ring-green/15"
                      id="price"
                      name="price"
                      type="number"
                      min="0.01"
                      step="0.01"
                      placeholder="0.00"
                      required
                    />
                  </div>
                </label>
              </div>

              <label
                className="grid gap-2 text-sm font-medium"
                htmlFor="description"
              >
                Description
                <textarea
                  className="min-h-32 resize-y rounded-md border border-[#deded5] p-3 text-sm leading-6 outline-none focus:border-green focus:ring-2 focus:ring-green/15"
                  id="description"
                  name="description"
                  minLength="10"
                  maxLength="200"
                  placeholder="Describe the product (10–200 characters)"
                  required
                />
                <span className="text-xs font-normal text-[#85877d]">
                  Keep the description between 10 and 200 characters.
                </span>
              </label>
            </section>

            <section className="grid gap-4" aria-labelledby="images-heading">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e8e7df] pb-3">
                <div>
                  <h2 className="text-sm font-semibold" id="images-heading">
                    Product images
                  </h2>
                  <p className="mt-1 text-xs text-[#74776e]">
                    Select image files from your device. Their file bytes are
                    stored in the database.
                  </p>
                </div>
              </div>

              <div className="grid gap-2">
                <label
                  className="text-sm font-medium"
                  htmlFor="product-image-files"
                >
                  Select image files
                </label>
                <input
                  className="block w-full cursor-pointer rounded-md border border-[#deded5] text-sm text-[#74776e] file:mr-4 file:cursor-pointer file:border-0 file:bg-[#f0f3ee] file:px-4 file:py-3 file:text-sm file:font-semibold file:text-green hover:file:bg-[#e6ece3]"
                  id="product-image-files"
                  type="file"
                  accept="image/*"
                  multiple
                  disabled={isProcessingImages || isSubmitting}
                  onChange={handleImageSelection}
                />
                <p className="text-xs leading-5 text-[#85877d]">
                  You can select multiple images. Each file can be up to 5 MB,
                  with up to 7 MB total.
                </p>
              </div>

              {images.length === 0 && (
                <p className="text-sm text-[#74776e]">No images selected yet.</p>
              )}

              {images.map((image, index) => (
                <div
                  className="grid gap-3 rounded-lg border border-[#e8e7df] p-3 sm:grid-cols-[150px_minmax(0,1fr)_auto] sm:items-center"
                  key={`${image.name}-${index}`}
                >
                  <ImagePreview src={image.dataUrl} index={index} />
                  <div className="min-w-0">
                    <p className="break-words text-sm font-medium text-ink">
                      {image.name}
                    </p>
                    <p className="mt-1 text-xs text-[#85877d]">
                      {(image.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>
                  <button
                    className="justify-self-start text-xs font-medium text-[#9a4b43] underline-offset-4 hover:underline sm:justify-self-auto"
                    type="button"
                    onClick={() => removeListItem(setImages, index)}
                    aria-label={`Remove image ${index + 1}`}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </section>

            <section className="grid gap-4" aria-labelledby="sizes-heading">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e8e7df] pb-3">
                <div>
                  <h2 className="text-sm font-semibold" id="sizes-heading">
                    Sizes
                  </h2>
                  <p className="mt-1 text-xs text-[#74776e]">
                    Optional. Add sizes such as S, M, or 42.
                  </p>
                </div>
                <button
                  className="rounded-md border border-[#cdd5ca] px-3 py-2 text-xs font-semibold text-green hover:bg-[#f5f7f3]"
                  type="button"
                  onClick={() => addListItem(setSizes)}
                >
                  + Add size
                </button>
              </div>

              {sizes.length === 0 && (
                <p className="text-sm text-[#74776e]">
                  No sizes added. Use “Add size” if this product has sizes.
                </p>
              )}

              <div className="grid gap-3 sm:grid-cols-2">
                {sizes.map((size, index) => (
                  <div className="flex gap-2" key={`size-${index}`}>
                    <label className="sr-only" htmlFor={`size-${index}`}>
                      Size {index + 1}
                    </label>
                    <input
                      className="h-11 min-w-0 flex-1 rounded-md border border-[#deded5] px-3 text-sm outline-none focus:border-green focus:ring-2 focus:ring-green/15"
                      id={`size-${index}`}
                      name={`size-${index}`}
                      placeholder="e.g. M"
                      value={size}
                      onChange={(event) =>
                        updateListItem(setSizes, index, event.target.value)
                      }
                    />
                    <button
                      className="px-2 text-xs font-medium text-[#9a4b43] underline-offset-4 hover:underline"
                      type="button"
                      onClick={() => removeListItem(setSizes, index)}
                      aria-label={`Remove size ${index + 1}`}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {status && (
              <p
                className={`rounded-md px-4 py-3 text-sm ${
                  status.type === "error"
                    ? "bg-red-50 text-red-800"
                    : "bg-green-50 text-green-900"
                }`}
                role={status.type === "error" ? "alert" : "status"}
              >
                {status.message}
              </p>
            )}

            <button
              className="flex h-12 items-center justify-center rounded-md bg-[#343d37] px-5 text-sm font-semibold text-white hover:bg-[#252e28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green disabled:cursor-wait disabled:opacity-60"
              type="submit"
              disabled={isSubmitting || isProcessingImages}
            >
              {isProcessingImages
                ? "Preparing images..."
                : isSubmitting
                  ? "Adding product..."
                  : "Add product"}
            </button>
          </form>
      </section>
    </StoreLayout>
  );
}

export default AdminAddProductPage;
