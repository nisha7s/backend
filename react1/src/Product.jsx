import products from "./data";
import { Link } from "react-router-dom";

function Products() {
    return (
        <div className="grid">

            {products.map((item) => (
                <Link to={`/product/${item.id}`}>

                    <div className="card" key={item.id}>

                        <img src={item.image} alt="" />

                        <h2>{item.name}</h2>

                        <h3>{item.price}</h3>

                        <p>⭐ {item.rating}</p>


                        <button>View Product</button>


                    </div>

                </Link>
            ))}

        </div>
    );
}

export default Products;