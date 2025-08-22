import { useEffect } from "react";
import Navbar from "./components/Navbar";
import MainRoutes from "./routes/mainRoutes";
import { useDispatch, useSelector } from "react-redux";
import { asynccurrentuser } from "./store/actions/userActions";
import { asyncloadproducts } from "./store/actions/productActions";

const App = () => {
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.userReducer);
  const { products } = useSelector((state) => state.productReducer);


  useEffect(() => {
    if (!users || Object.keys(users).length === 0) {
      dispatch(asynccurrentuser());
    }
  }, [users, dispatch]);


  useEffect(() => {
    if (!products || products.length === 0) {
      dispatch(asyncloadproducts());
    }
  }, [products, dispatch]);

  return (
    <div className="w-screen min-h-screen bg-zinc-900 text-white p-20 font-[San-Francisco]">
      <Navbar />
      <MainRoutes />
    </div>
  );
};

export default App;