import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  asyncdeleteproduct,
  asyncupdateproduct,
} from "../../store/actions/productActions";

const ProductDetails = () => {
  const { id } = useParams();

  const users = useSelector((state) => state.userReducer.users)
  const  products = useSelector((state) => state.productReducer.products);

  const product = products?.find((product) => product.id == id);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    defaultValues: {
      image: product?.image,
      title: product?.title,
      description: product?.description,
      price: product?.price,
      category: product?.category,
    },
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const DeleteHandler = () => {
    dispatch(asyncdeleteproduct(id));
    navigate("/");
  };

  const UpdateProductHandler = (product) => {
    dispatch(asyncupdateproduct(id, product));
    console.log(product);
  };

  return product ? (
    <>
      <div className="flex flex-col lg:flex-row gap-10 p-6 max-w-7xl mx-auto">
        {/* Left - Product Image */}
        <img
          className="w-200px lg:w-1/2 max-h-[300px] object-contain rounded-xl "
          src={product.image}
          alt={product.title}
        />

        {/* Right - Product Info */}
        <div className="w-full lg:w-1/2 space-y-6">
          <h1 className="text-4xl font-semibold leading-tight">
            {product.title}
          </h1>
          <h2 className="text-2xl text-green-400 font-bold">
            ₹{product.price}
          </h2>
          <h3 className="text-base text-gray-300 italic">{product.category}</h3>
          <p className="text-gray-200">{product.description}</p>
          <button className="mt-4 px-6 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700 transition">
            Add to cart
          </button>
        </div>
      </div>

      {users && users?.isAdmin && (
        <div className="mt-10 flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto p-6 bg-zinc-900 rounded-xl shadow-lg">
          <form
            onSubmit={handleSubmit(UpdateProductHandler)}
            className="w-full lg:w-2/3 space-y-5"
          >
            <input
              {...register("image")}
              className="w-full text-lg p-3 rounded border border-gray-700 bg-zinc-800 text-white"
              type="url"
              placeholder="Image URL"
            />
            <input
              {...register("title")}
              className="w-full text-lg p-3 rounded border border-gray-700 bg-zinc-800 text-white"
              type="text"
              placeholder="Title"
            />
            <input
              {...register("price")}
              className="w-full text-lg p-3 rounded border border-gray-700 bg-zinc-800 text-white"
              type="text"
              placeholder="Price"
            />
            <input
              {...register("category")}
              className="w-full text-lg p-3 rounded border border-gray-700 bg-zinc-800 text-white"
              type="text"
              placeholder="Category"
            />
            <textarea
              {...register("description")}
              className="w-full text-lg p-3 resize-none rounded border border-gray-700 bg-zinc-800 text-white"
              rows={4}
              placeholder="Description"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded transition"
            >
              Update Product
            </button>
          </form>

          <div className="w-full lg:w-1/3 flex flex-col justify-center items-center">
            <button
              onClick={DeleteHandler}
              type="button"
              className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded transition"
            >
              Delete Product
            </button>
          </div>
        </div>
      )}
    </>
  ) : (
    "Loading..."
  );
};

export default ProductDetails;
