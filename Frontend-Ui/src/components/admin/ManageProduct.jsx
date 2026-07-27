import React, { useEffect, useState } from "react";
import axios from "axios";

const ManageProduct = () => {
  const [product, setProduct] = useState([]);

  // UPDATED DATAT STORED IN STATE :
  const [editId, setEditId] = useState(null);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [description, setDescription] = useState("");

  // const Products=require("../");

  async function getProduct() {
    try {
      // const responce = await axios.get("http://localhost:5000/products");
      const responce = await axios.get(
        `${import.meta.env.VITE_API_URL}/products`,
      );
      console.log("API RESPONSE:", responce.data);
      setProduct(responce.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteProduct(id) {
    try {
      // await axios.delete(`http://localhost:5000/products/${id}`);
      await axios.delete(`${import.meta.env.VITE_API_URL}/products/${id}`);

      setProduct(product.filter((item) => item._id !== id));
      getProduct();
    } catch (error) {
      console.log(error);
    }
  }

  function editProduct(product) {
    setEditId(product._id);

    setName(product.name);
    setPrice(product.price);
    setStock(product.stock);
    setDescription(product.description);
  }

  // UPDATION CODE :
  async function updateProduct() {
    try {
      // await axios.put(`http://localhost:5000/products/${editId}`, {
      await axios.put(`${import.meta.env.VITE_API_URL}/products/${editId}`, {
        name,
        price,
        stock,
        description,
      });

      // Reload products
      getProduct();

      // Exit edit mode
      setEditId(null);

      // Clear form states
      setName("");
      setPrice("");
      setStock("");
      setDescription("");
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getProduct();
  }, []);
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Manage Products
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {product.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition duration-300"
            >
              {editId === product._id ? (
                <input
                  className="border p-2 w-full mb-3"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              ) : (
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {product.name}
                </h3>
              )}
              {/* <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {product.name}
              </h3> */}

              {editId === product._id ? (
                <input
                  className="border p-2 w-full"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              ) : (
                <>₹{product.price}</>
              )}

              {/* <p className="text-gray-600 mb-2">
                <span className="font-medium text-gray-800">Price:</span> ₹ ₹
                {product.price}
              </p> */}

              {editId === product._id ? (
                <input
                  className="border p-2 w-full"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                />
              ) : (
                <p className="text-gray-600">
                  <span className="font-medium text-gray-800">Stock:</span>{" "}
                  {product.stock}
                </p>
              )}

              {/* <p className="text-gray-600">
                <span className="font-medium text-gray-800">Stock:</span>{" "}
                {product.stock}
              </p> */}

              {editId === product._id ? (
                <textarea
                  className="border p-2 w-full"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              ) : (
                product.description
              )}
              {/* 
              <p className="text-gray-600">
                <span className="font-medium text-gray-800">Description:</span>{" "}
                {product.description}
              </p> */}

              <div className="mt-5 flex gap-3">
                <div className="mt-5 flex gap-3">
                  {editId === product._id ? (
                    <>
                      <button
                        onClick={updateProduct}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                      >
                        Update
                      </button>

                      <button
                        onClick={() => setEditId(null)}
                        className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => editProduct(product)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteProduct(product._id)}
                        className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
                {/* <button
                  onClick={() => editProduct(product)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Edit
                </button> */}

                {/* <button
                  onClick={() => deleteproduct(product._id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                >
                  Delete
                </button> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManageProduct;
