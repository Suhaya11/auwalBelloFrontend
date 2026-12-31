import { serverUrl } from "../lib/api.js";

function ProductImage({ images = [], title = "Product", className = "" }) {
  const image = images[0];
  const source = image?.startsWith("gridfs:")
    ? `${serverUrl}/api/products/images/${image.slice("gridfs:".length)}`
    : image;

  if (!source) {
    return (
      <div
        className={`grid place-items-center bg-[#e8ebe1] text-sm text-[#74776e] ${className}`}
      >
        No image
      </div>
    );
  }

  return (
    <img
      className={`bg-[#f0efe8] object-cover ${className}`}
      src={source}
      alt={title}
      loading="lazy"
      onError={(event) => {
        event.currentTarget.style.visibility = "hidden";
      }}
    />
  );
}

export default ProductImage;
