// Star rating component
const StarRating = ({ rating }) => {
  return (
    <div className="flex items-center gap-1">
      <div className="flex text-[12px] leading-[12px]">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < rating ? "text-[#fdc040]" : "text-[#d3ced2]"}>
            ★
          </span>
        ))}
      </div>
      <span className="font-['Lato',sans-serif] text-[#b6b6b6] text-[13px] leading-[13px]">
        {rating}
      </span>
    </div>
  );
};

// Product item component
const ProductItem = ({ product }) => {
  return (
    <div className="flex items-center gap-4 px-3">
      {/* Product Image */}
      <div className="flex-shrink-0 w-[112.5px] h-[112.5px]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1">
        {/* Name */}
        <h4 className="font-['Quicksand',sans-serif] font-bold text-[#253d4e] text-[16px] leading-[19.2px] mb-2">
          {product.name.split('\n').map((line, i) => (
            <p key={i} className={i === 0 ? "mb-0" : ""}>{line}</p>
          ))}
        </h4>

        {/* Rating */}
        <div className="mb-2">
          <StarRating rating={product.rating} />
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="font-['Quicksand',sans-serif] font-bold text-[#3bb77e] text-[18px] leading-[18px] underline">
            ${product.price.toFixed(2)}
          </span>
          <span className="font-['Quicksand',sans-serif] font-semibold text-[#adadad] text-[14px] leading-[18px] line-through opacity-50">
            ${product.originalPrice.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

// Section component with title and products
const ProductSection = ({ title, products }) => {
  return (
    <div className="flex-1 p-[10px]">
      {/* Title */}
      <div className="mb-[30px]">
        <h3 className="font-['Quicksand',sans-serif] font-bold text-[#253d4e] text-[24px] leading-[30px] mb-5">
          {title}
        </h3>
        <div className="border-t border-[#ececec] w-full"></div>
        <div className="border-t-2 border-[#bce3c9] w-[88px] mt-[-1px]"></div>
      </div>

      {/* Products List */}
      <div className="flex flex-col gap-4">
        {products.map((product, index) => (
          <ProductItem key={index} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductSection;
