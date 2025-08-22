import { nanoid } from "nanoid";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { asynccreateproduct } from "../../store/actions/productActions";


const CreateProduct = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const CreateProductHandler = (product) => {
    product.id = nanoid();
    dispatch(asynccreateproduct(product));
    console.log(product);
    navigate("/");
  };

  return (
    <div className="w-full h-auto max-w-5xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-white mb-8">
        🛒 Add a New Product
      </h2>

      <div className="flex justify-end-safe">
        <img
          src={watch("image") || "https://shorturl.at/O0JW7"}
          alt="Preview"
          className="w-60 h-40 object-fill rounded-md border bg-white"
        />
      </div>

      <form onSubmit={handleSubmit(CreateProductHandler)} className="space-y-8">
        <div>
          <label htmlFor="title" className="block text-white font-medium mb-1">
            Title
          </label>
          <input
            {...register("title")}
            id="title"
            type="text"
            placeholder="title"
            className="w-full rounded-md px-4 py-2 bg-zinc-500 text-white"
          />
        </div>

        <div>
          <label htmlFor="price" className="block text-white font-medium mb-1">
            Price ($)
          </label>
          <input
            {...register("price")}
            id="price"
            type="number"
            placeholder="9.99"
            className="w-full rounded-md px-4 py-2 bg-zinc-500 text-white"
          />
        </div>
        <div>
          <label
            htmlFor="description"
            className="block text-white font-medium mb-1"
          >
            Description
          </label>
          <textarea
            {...register("description")}
            id="description"
            rows="4"
            placeholder="Describe your product..."
            className="w-80 h-12 rounded-md px-4 py-2 bg-zinc-500 text-white resize-none"
          />
        </div>

        <div>
          <label htmlFor="image" className="block text-white font-medium mb-1">
            Image URL
          </label>
          <input
            {...register("image")}
            id="image"
            type="url"
            placeholder="Image Url"
            className="w-80 rounded-md px-4 py-2 bg-zinc-500 text-white"
          />
        </div>
        <div>
          <label
            htmlFor="category"
            className="block text-white font-medium mb-1"
          >
            Category
          </label>
          <input
            {...register("category")}
            id="category"
            type="text"
            placeholder="category"
            className="w-80 rounded-md px-4 py-2 bg-zinc-500 text-white"
          />
        </div>

        <div>
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-yellow-300 hover:text-red-500 transition"
          >
            ✅ Add Product
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateProduct;
