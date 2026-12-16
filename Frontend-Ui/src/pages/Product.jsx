
import  { useContext } from "react";
import axios from "axios";
import { cartcontext } from "../context/CartProvider";
import { auth } from "../config/config";

function Products() {

  // Access global products and cart functions
  const { products, getCart } = useContext(cartcontext);

  // Add product to cart
  const addToCart = async (product) => {
    try {
      const user = auth.currentUser;

      if (!user) {
        alert("Please login first");
        return;
      }

      await axios.post(
        `${import.meta.env.VITE_API_URL}/cart`,
        {
          userId: user.uid,
          productId: product._id,
          title: product.name,
          image: product.image,
          price: product.price,
        }
      );

      await getCart();

      alert("Product Added Successfully");

    } catch (error) {
      console.log(error);
      alert(
        error.response?.data?.message ||
        "Failed to add product"
      );
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-8">

      <h1 className="text-4xl font-bold text-center mb-10">
        Our Products
      </h1>

      {products.length === 0 ? (
        <p className="text-center text-gray-600">
          No products available
        </p>
      ) : (

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {products.map((product) => (

            <div
              key={product._id}
              className="bg-white rounded-xl shadow-lg p-5 hover:shadow-2xl transition"
            >

              <img
                src={
                  product.image
                    ? `${import.meta.env.VITE_API_URL}/uploads/${product.image}`
                    : "https://via.placeholder.com/250"
                }
                alt={product.name}
                className="w-full h-56 object-cover rounded-lg"
              />

              <h2 className="text-xl font-semibold mt-4">
                {product.name}
              </h2>

              <p className="text-green-600 text-lg font-bold mt-2">
                ₹{product.price}
              </p>

              <p className="text-gray-600 mt-2">
                {product.description}
              </p>

              <button
                onClick={() => addToCart(product)}
                className="mt-5 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Add to Cart
              </button>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Products;
