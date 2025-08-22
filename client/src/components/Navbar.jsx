// import { NavLink } from "react-router-dom";
// import { asynclogoutuser } from "../store/actions/userActions";
// import { useDispatch, useSelector } from "react-redux";

// const Navbar = () => {
//   const user = useSelector((state) => state.userReducer.users);

//   const dispatch = useDispatch();
//   const logouthandler = () => {
//     dispatch(asynclogoutuser());
//   };

//   return (
//     <nav className="mb-10 flex justify-center items-center gap-x-5 p-5">
//       <NavLink to="/">Home</NavLink>
//       {/* <NavLink to="/products">Products</NavLink> */}
//       {user ? (
//         <>
//           <NavLink to="/admin/create-product">Create Product</NavLink>
//           <NavLink to="/admin/user-profile">Profile</NavLink>
//           <NavLink onClick={logouthandler} to="/logout">
//             Logout
//           </NavLink>
//         </>
//       ) : (
//         <>
//           <NavLink to="/login">Login</NavLink>
//         </>
//       )}
//     </nav>
//   );
// };

// export default Navbar;

import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { asynclogoutuser } from "../store/actions/userActions";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const user = useSelector((state) => state.userReducer.users);
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);

  const logouthandler = () => {
    dispatch(asynclogoutuser());
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinkClass = ({ isActive }) =>
    `block px-4 py-2 rounded hover:bg-zinc-700 transition ${
      isActive ? "bg-zinc-800" : ""
    }`;

  return (
    <header className="bg-zinc-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide">🛒 Ecom</h1>

        <div className="sm:hidden">
          <button onClick={toggleMenu}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        <nav className="hidden sm:flex items-center gap-4">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>

          {user && user.isAdmin && (
            <NavLink to="/admin/create-product" className={navLinkClass}>
              Create Product
            </NavLink>
          )}

          {user ? (
            <>
              <NavLink to="/cart" className={navLinkClass}>
                Cart
              </NavLink>
              <NavLink to="/admin/user-profile" className={navLinkClass}>
                Profile
              </NavLink>
              <button
                onClick={logouthandler}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded transition"
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/login" className={navLinkClass}>
              Login
            </NavLink>
          )}
        </nav>
      </div>

      {isOpen && (
        <nav className="sm:hidden px-4 pb-4 space-y-2">
          <NavLink to="/" className={navLinkClass} onClick={toggleMenu}>
            Home
          </NavLink>

          {user && user.isAdmin && (
            <NavLink
              to="/admin/create-product"
              className={navLinkClass}
              onClick={toggleMenu}
            >
              Create Product
            </NavLink>
          )}

          {user ? (
            <>
              <NavLink to="/cart" className={navLinkClass}>
                Cart
              </NavLink>
              <NavLink
                to="/admin/user-profile"
                className={navLinkClass}
                onClick={toggleMenu}
              >
                Profile
              </NavLink>
              <button
                onClick={() => {
                  toggleMenu();
                  logouthandler();
                }}
                className="w-full text-left px-4 py-2 bg-red-600 hover:bg-red-700 rounded transition"
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/login" className={navLinkClass} onClick={toggleMenu}>
              Login
            </NavLink>
          )}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
