import React, { useEffect, useState, Suspense } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { asyncupdateuser } from "../store/actions/userActions";
import axios from "../apis/axiosConfig";
import InfiniteScroll from "react-infinite-scroll-component";

const ProductsList = ({ products, AddToCartHandler }) => {
  return (
    <div className="products-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6 max-w-7xl mx-auto">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-zinc-900 border border-zinc-800 rounded-xl shadow-lg p-4 hover:shadow-xl transition"
        >
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-48 object-contain rounded mb-4 bg-white"
          />
          <h1 className="font-semibold text-lg text-white mb-1">
            {product.title.length > 50
              ? product.title.slice(0, 50) + "..."
              : product.title}
          </h1>
          <p className="text-gray-400 text-sm mb-3">
            {product.description.slice(0, 80)}...
          </p>

          <div className="flex justify-between items-center mb-3">
            <span className="text-green-400 font-semibold">
              ₹{product.price}
            </span>
            <button
              onClick={() => AddToCartHandler(product)}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded"
            >
              Add to cart
            </button>
          </div>

          <Link
            className="text-blue-400 hover:text-blue-300 text-sm underline block text-center"
            to={`/product/${product.id}`}
          >
            More Info
          </Link>
        </div>
      ))}
    </div>
  );
};

const Products = () => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.userReducer.users);

  const [products, setproducts] = useState([]);
  const [hasMore, sethasMore] = useState(true);
  const [loading, setLoading] = useState(true);

  const fetchproducts = async () => {
    try {
      const { data } = await axios.get(
        `/products?_limit=6&_start=${products.length}`
      );
      if (data.length > 0) {
        setproducts((prev) => [...prev, ...data]);
      } else {
        sethasMore(false);
      }
    } catch (error) {
      console.log(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchproducts();
  }, []);

  const AddToCartHandler = (product) => {
    const copyuser = { ...users, cart: users.cart ? [...users.cart] : [] };

    const x = copyuser.cart.findIndex((c) => c.product.id === product.id);

    if (x === -1) {
      copyuser.cart.push({
        product,
        quantity: 1,
      });
    } else {
      copyuser.cart[x] = {
        ...copyuser.cart[x],
        quantity: copyuser.cart[x].quantity + 1,
      };
    }

    dispatch(asyncupdateuser(users.id, copyuser));
  };

  return (
    <Suspense
      fallback={<div className="text-center text-gray-400 p-6">Loading...</div>}
    >
      {loading ? (
        <div className="text-center text-gray-400 p-6">Loading Products...</div>
      ) : (
        <InfiniteScroll
          dataLength={products.length}
          next={fetchproducts}
          hasMore={hasMore}
          loader={
            <h4 className="text-center text-gray-400 mt-4">Loading more...</h4>
          }
          endMessage={
            <p className="text-center text-gray-500 mt-4">
              <b>No more products to show 🙂</b>
            </p>
          }
        >
          <ProductsList
            products={products}
            AddToCartHandler={AddToCartHandler}
          />
        </InfiniteScroll>
      )}
    </Suspense>
  );
};

export default Products;