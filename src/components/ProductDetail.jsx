import React from "react";
import { useParams } from "react-router-dom";
import data from "../assets/data";   // 👈 import data.js

const ProductDetail = () => {
  const { id } = useParams();
  const product = data.find((item) => item.id === parseInt(id));

  if (!product) return <h2>Product not found</h2>;

  // Filter related products (same category but not same id)
  const relatedProducts = data.filter(
    (item) => item.category === product.category && item.id !== product.id
  );

  return (
    <div>
      <h1>{product.name}</h1>
      <img src={product.image} alt={product.name} width="200" />
      <p>Price: ${product.new_price}</p>
      <p>Old Price: ${product.old_price}</p>

      <h2>Related Products</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        {relatedProducts.map((item) => (
          <div key={item.id}>
            <img src={item.image} alt={item.name} width="150" />
            <p>{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductDetail;