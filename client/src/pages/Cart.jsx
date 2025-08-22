import { useDispatch, useSelector } from "react-redux";
import { asyncupdateuser } from "../store/actions/userActions";

const Cart = () => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.userReducer.users);
  const products = useSelector((state) => state.productReducer.products);

  const IncreaseQuantityHandler = (index, product) => {
    const copyuser = { ...users, cart: [...users.cart] };

    copyuser.cart[index] = {
      ...copyuser.cart[index],
      product,
      quantity: copyuser.cart[index].quantity + 1,
    };


    dispatch(asyncupdateuser(users.id, copyuser));
  };

  const DecreaseQuantityHandler = (index, product) => {
    const copyuser = { ...users, cart: [...users.cart] };

    if (copyuser.cart[index].quantity > 1) {
      copyuser.cart[index] = {
        ...copyuser.cart[index],
        product,
        quantity: copyuser.cart[index].quantity - 1,
      };

      dispatch(asyncupdateuser(users.id, copyuser));
    }
  };


  const RemoveItemHandler = (index) => {
    const copyuser = { ...users, cart: [...users.cart] };

    copyuser.cart.splice(index, 1);

    dispatch(asyncupdateuser(users.id, copyuser));
  };



  const cartItems = users.cart.map((c, index) => (
    <li
      key={c.product.id}
      className="flex items-center gap-6 mb-6 bg-gray-800 p-4 rounded-2xl shadow-md hover:shadow-lg transition"
    >
      <img
        className="w-28 h-28 object-cover rounded-xl"
        src={c.product.image}
        alt={c.product.title}
      />

      <div className="flex flex-col flex-1">
        <h3 className="text-lg font-semibold text-white">{c.product.title}</h3>
        <p className="text-gray-300 mt-1">₹{c.product.price}</p>
      </div>

      <div className="flex items-center gap-3">
        <button
        onClick={()=>DecreaseQuantityHandler(index,c.product)}
          className="px-3 py-1 bg-gray-700 text-white rounded-lg hover:bg-gray-600"
        >
          -
        </button>
        <span className="px-3 py-1 bg-gray-900 text-white rounded-lg">
          {c.quantity}
        </span>
        <button
          onClick={() => IncreaseQuantityHandler(index, c.product)}
          className="px-3 py-1 bg-gray-700 text-white rounded-lg hover:bg-gray-600"
        >
          +
        </button>
      </div>
      <button
        onClick={() => RemoveItemHandler(index)}
        className="ml-4 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-500 transition"
      >
        🗑 Remove
      </button>
    </li>
  ));

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6 text-white">Your Cart</h2>
      <ul>{cartItems}</ul>
    </div>
  );
};

export default Cart;