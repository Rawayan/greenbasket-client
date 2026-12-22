import { useState } from "react";
import { ImageOff } from "../../components/ui/icons";

const ProductImageGallery = ({ product, images: imagesProp }) => {
  const productName = product?.name || "Product";

  const images = [
    ...(Array.isArray(imagesProp)
      ? imagesProp.map((image) =>
          typeof image === "string" ? image : image?.url
        )
      : []),
    ...(Array.isArray(product?.images)
      ? product.images.map((image) =>
          typeof image === "string" ? image : image?.url
        )
      : []),
    product?.image,
  ].filter(Boolean);

  const [activeImage, setActiveImage] = useState(0);

  if (!images.length) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-3xl bg-gray-100 text-gray-300">
        <ImageOff size={64} />
      </div>
    );
  }

  const selectedImage = images[activeImage] || images[0];

  return (
    <div>
      <div className="aspect-square overflow-hidden rounded-3xl bg-white">
        <img
          src={selectedImage}
          alt={productName}
          className="h-full w-full object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-3">
          {images.map((image, index) => (
            <button
              type="button"
              key={`${image}-${index}`}
              onClick={() => setActiveImage(index)}
              className={[
                "h-20 w-20 overflow-hidden rounded-xl border-2 transition",
                activeImage === index
                  ? "border-brand-700"
                  : "border-transparent",
              ].join(" ")}
              aria-label={`View product image ${index + 1}`}
            >
              <img
                src={image}
                alt={`${productName} ${index + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductImageGallery;
