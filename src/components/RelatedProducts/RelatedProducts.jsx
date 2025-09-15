import React from "react";
import Item from "../Item/Item";
import data_product from "../../assets/data";
import "./RelatedProducts.css";


const RelatedProducts = ({ category, currentId }) => {
  // Filter products based on same category and exclude current product
  const relatedProducts = data_product.filter(
    (item) => item.category === category && item.id !== currentId
  );

  return (
    <div className="relatedproducts">
      <h1>Related Products</h1>
      <hr />
      <div className="relatedproducts-item">
        {relatedProducts.length > 0 ? (
          relatedProducts.map((item) => (
            <Item
              key={item.id}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))
        ) : (
          <p style={{ textAlign: "center", marginTop: "20px" }}>
            No related products found
          </p>
        )}
      </div>
    </div>
  );
};

export default RelatedProducts;
