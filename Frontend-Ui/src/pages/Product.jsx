function Products() {
  const products = [
    {
      id: 1,
      name: "Wireless Mouse",
      price: 799,
      image: "https://via.placeholder.com/250",
    },
    {
      id: 2,
      name: "Keyboard",
      price: 1499,
      image: "https://via.placeholder.com/250",
    },
    {
      id: 3,
      name: "Headphones",
      price: 1999,
      image: "https://via.placeholder.com/250",
    },
    {
      id: 4,
      name: "Smart Watch",
      price: 3999,
      image: "https://via.placeholder.com/250",
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <h1 className="text-4xl font-bold text-center mb-10">
        Our Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-lg p-5 hover:shadow-2xl transition"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-56 object-cover rounded-lg"
            />

            <h2 className="text-xl font-semibold mt-4">
              {product.name}
            </h2>

            <p className="text-green-600 text-lg font-bold mt-2">
              ₹{product.price}
            </p>

            <button className="mt-5 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;