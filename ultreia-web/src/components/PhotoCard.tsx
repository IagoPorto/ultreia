import React from "react";

type ProductCardProps = {
  imageSrc: string;
  altText: string;
  name: string;
  price: string;
};

const ProductCard: React.FC<ProductCardProps> = ({
  imageSrc,
  altText,
  name,
  price,
}) => {
  return (
    <main className="photo-card">
      <img src={imageSrc} alt={altText} className="photo" />
      <p className="product-name">{name}</p>
      <p className="product-price">{price}</p>
    </main>
  );
};

export default ProductCard;
