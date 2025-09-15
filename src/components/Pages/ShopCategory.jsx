// src/components/ShopCategory/ShopCategory.jsx
import React, { useContext, useState, useMemo } from "react";
import { ShopContext } from "../Context/ShopContext";
import dropdown_icon from "../../assets/dropdown_icon.png";

// Videos & images (you already have these)
import bannerVideoWomen from "../../assets/reactt.mp4";
import bannerVideoMen from "../../assets/mens.mp4";
import bannerVideoKids from "../../assets/baby.mp4";

import leftImage from "../../assets/model.jpg";
import rightImage from "../../assets/model1.jpg";
import menLeftImage from "../../assets/men1.jpg";
import menRightImage from "../../assets/men3.jpg";
import kidsLeftImage from "../../assets/baby1.jpg";
import kidsRightImage from "../../assets/baby2.jpg";

import "./ShopCategory.css";
import Item from "../Item/Item";

const ShopCategory = ({ category }) => {
  const { all_product } = useContext(ShopContext);

  // Load More logic
  const [visible, setVisible] = useState(12);
  const [sortBy, setSortBy] = useState("featured");

  const loadMore = () => setVisible((p) => p + 12);

  // select hero/video images
  const bannerVideo =
    category === "men" ? bannerVideoMen : category === "kids" ? bannerVideoKids : bannerVideoWomen;

  const leftBanner =
    category === "men" ? menLeftImage : category === "kids" ? kidsLeftImage : leftImage;
  const rightBanner =
    category === "men" ? menRightImage : category === "kids" ? kidsRightImage : rightImage;

  // filter products for this category
  const filteredProducts = useMemo(
    () => all_product.filter((it) => it.category === category),
    [all_product, category]
  );

  // sorted slice according to sortBy
  const sortedProducts = useMemo(() => {
    const copy = [...filteredProducts];
    if (sortBy === "low-high") {
      copy.sort((a, b) => Number(a.new_price) - Number(b.new_price));
    } else if (sortBy === "high-low") {
      copy.sort((a, b) => Number(b.new_price) - Number(a.new_price));
    } else if (sortBy === "newest") {
      // if you have createdAt field use it; otherwise keep original ordering
      copy.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    }
    return copy;
  }, [filteredProducts, sortBy]);

  return (
    <div className="shop-category">
      {/* Hero */}
      <div className="shopcategory-hero">
        <img src={leftBanner} alt={`${category} left`} className="side-img" />
        <video
          key={category}
          className="center-video"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={bannerVideo} type="video/mp4" />
        </video>
        <img src={rightBanner} alt={`${category} right`} className="side-img" />
      </div>

      {/* Index + Sort */}
      <div className="shopcategory-indexSort">
        <p>
          <span>
            Showing 1-{Math.min(visible, sortedProducts.length)}
          </span>{" "}
          out of {sortedProducts.length} products
        </p>

        <div className="shopcategory-sort">
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="newest">Newest Arrivals</option>
          </select>
          <img src={dropdown_icon} alt="sort" />
        </div>
      </div>

      {/* Products Grid */}
      <div className="shopcategory-products">
        {sortedProducts.slice(0, visible).map((item) => (
          <Item
            key={item.id}
            id={item.id}
            name={item.name}
            image={item.image}
            new_price={item.new_price}
            old_price={item.old_price}
          />
        ))}
      </div>

      {/* Load More */}
      {visible < sortedProducts.length && (
        <div className="shopcategory-loadmore" onClick={loadMore}>
          Explore More
        </div>
      )}
    </div>
  );
};

export default ShopCategory;
