// src/components/Pages/Home.jsx
import { Link } from "react-router-dom";
import data from "../assets/data";


const Home = () => {
  // Sirf men category filter karo
  const menProducts = data.filter((item) => item.category === "men");

  return (
    <div className="home">
      <h1 className="home-title">Men's Collection</h1>
      <div className="home-products">
        {menProducts.map((item) => (
          <Link key={item.id} to={`/product/${item.id}`} className="home-card">
            <img src={item.image} alt={item.name} className="home-image" />
            <p className="home-name">{item.name}</p>
            <p className="home-price">${item.new_price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;
