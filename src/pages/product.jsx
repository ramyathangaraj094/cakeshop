import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Chocolate Truffle Cake",
    category: "Chocolate",
    price: 599,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 2,
    name: "Black Forest Cake",
    category: "Chocolate",
    price: 699,
    image: "https://images.unsplash.com/photo-1602351447937-745cb720612f?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 3,
    name: "Red Velvet Cake",
    category: "Premium",
    price: 799,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 4,
    name: "Vanilla Cake",
    category: "Vanilla",
    price: 499,
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 5,
    name: "Strawberry Cake",
    category: "Fruit",
    price: 649,
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 6,
    name: "Pineapple Cake",
    category: "Fruit",
    price: 549,
    image: "https://images.unsplash.com/photo-1559622214-f8a9850965bb?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 7,
    name: "Butterscotch Cake",
    category: "Special",
    price: 699,
    image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 8,
    name: "Blueberry Cake",
    category: "Fruit",
    price: 899,
    image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 9,
    name: "Rainbow Cake",
    category: "Kids",
    price: 999,
    image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 10,
    name: "Wedding Cake",
    category: "Premium",
    price: 1999,
    image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=500&q=80"
  }
];

function Product({ addToCart }) {
  const [category, setCategory] = useState("All");

  const filteredProducts =
    category === "All"
      ? products
      : products.filter(
          (product) => product.category === category
        );

  const categories = [
    "All",
    "Chocolate",
    "Premium",
    "Kids",
    "Fruit",
    "Special",
    "Vanilla"
  ];

  return (
    <>
      <h2 className="text-3xl font-bold text-center mb-6">
        Products
      </h2>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-5 py-2 rounded-full font-medium transition ${
              category === cat
                ? "bg-pink-500 text-white"
                : "bg-gray-200 hover:bg-pink-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow p-4"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-48 w-full object-cover rounded"
            />

            <h3 className="font-bold mt-3 text-lg">
              {product.name}
            </h3>

            <p className="text-gray-500">
              {product.category}
            </p>

            <p className="text-pink-500 font-bold mt-2">
              ₹{product.price}
            </p>

            <button
              onClick={() => addToCart(product)}
              className="w-full mt-3 bg-pink-500 text-white py-2 rounded hover:bg-pink-600"
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default Product;