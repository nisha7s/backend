import { useParams } from "react-router-dom";
import products from "./data";

function ProductDetails() {

  const { id } = useParams();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return <h1>Product Not Found</h1>;
  }

  return (
    <div className="details">

      <img src={product.image} alt="" />

      <h1>{product.name}</h1>

      <h2>{product.price}</h2>

      <h3>⭐ {product.rating}</h3>

      <button>Add To Cart</button>

    </div>
  );
}

export default ProductDetails;