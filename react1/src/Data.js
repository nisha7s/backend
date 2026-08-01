const [products, setProducts] = useState([]);
function fetchProducts() {
  const data = await fetch("https://react-class-kby9.onrender.com");
  const products = await data.json();
  setProducts(products);
}


useEffect(() => {
  fetchProducts();
});

const products = [
  {
    id: 1,
    name: "Pink Handbag",
    price: "$45",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
  },
  {
    id: 2,
    name: "Luxury Watch",
    price: "$80",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500"
  },
  {
    id: 3,
    name: "White Shoes",
    price: "$55",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 4,
    name: "Headphone",
    price: "$35",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    id: 5,
    name: "Perfume",
    price: "$40",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500"
  },
  {
    id: 6,
    name: "Lipstick",
    price: "$18",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500"
  },
  {
    id: 7,
    name: "Sunglass",
    price: "$22",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
  },
  {
    id: 8,
    name: "Dress",
    price: "$60",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500"
  },
  {
    id: 9,
    name: "Smart Phone",
    price: "$499",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
  },
  {
    id: 10,
    name: "Laptop",
    price: "$899",
    rating: 5,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
  }
];

export default products;