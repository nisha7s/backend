import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">

      <h1>Welcome To Girlish Shop</h1>

      <p>Best Fashion Accessories</p>

      <Link to="/products">
        <button>Shop Now</button>
      </Link>

    </div>
  );
}

export default Home;