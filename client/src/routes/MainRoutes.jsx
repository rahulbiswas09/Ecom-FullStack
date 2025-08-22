import { lazy , Suspense} from "react";
import { Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";


const Products = lazy(() => import("../pages/products"));
const Login = lazy(() => import("../pages/Login"));
const Register = lazy(() => import("../pages/register"));
const Logout = lazy(() => import("../pages/user/logout"));
const CreateProduct = lazy(() => import("../pages/admin/CreateProduct"));
const ProductDetails = lazy(() => import("../pages/admin/ProductDetails"));
const UserProfile = lazy(() => import("../pages/user/UserProfile"));
const AuthWrapper = lazy(() => import("./AuthWrapper"));
const PageNotFound = lazy(() => import("../pages/PageNotFound"));
const Cart = lazy(() => import("../pages/Cart"));

const MainRoutes = () => {
  const { users } = useSelector((state) => state.userReducer);

  return (
    
    <Routes>
      <Route path="/" element={<Products />}></Route>

      <Route path="/login" element={<Login />}></Route>
      <Route path="/register" element={<Register />}></Route>
      <Route path="/logout" element={<Logout />}></Route>

      {users?.isAdmin && (
        <Route
          path="/admin/create-product"
          element={
            <AuthWrapper>
              <CreateProduct />
            </AuthWrapper>
          }
        ></Route>
      )}

      <Route
        path="/admin/user-profile"
        element={
          <AuthWrapper>
            <UserProfile />
          </AuthWrapper>
        }
      ></Route>


      <Route
        path="/product/:id"
        element={
          <AuthWrapper>
            <ProductDetails />
          </AuthWrapper>
        }
      ></Route>

      <Route path="/cart"
      element={
        <AuthWrapper>
          <Cart/>
        </AuthWrapper>
      }
      ></Route>
      
      


      <Route path="*" element={<PageNotFound />}></Route>
    </Routes>
  );
};

export default MainRoutes;
