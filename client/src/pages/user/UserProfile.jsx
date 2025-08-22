import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { asyncdeleteuser, asynclogoutuser, asyncupdateuser } from "../../store/actions/userActions";
import { useEffect } from "react";

const UserProfile = () => {
  const users  = useSelector((state) => state.userReducer.users);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue
  } = useForm({
    defaultValues: {
      username: users?.username,
      email: users?.email,
      password: users?.password,
      confirmPassword: users?.password,
    },
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const LogoutHandler =()=>{
    dispatch(asynclogoutuser());
    navigate("/login")
  }

  const DeleteHandler = () => {
    dispatch(asyncdeleteuser(users.id));
    navigate("/login");
  };

  const UpdateUserHandler = (user ) => {
    dispatch(asyncupdateuser(users.id, user));

  };

  const password = watch("password");
  useEffect(() => {
    setValue("confirmPassword", password);
  }, [password, setValue]);

  return users? (

    <div className="max-w-4xl mx-auto mt-10 px-4">
  <div className="bg-zinc-900 p-6 md:p-10 rounded-2xl shadow-lg flex flex-col lg:flex-row gap-10">
    {/* Update Form */}
    <form
      onSubmit={handleSubmit(UpdateUserHandler)}
      className="w-full lg:w-2/3 space-y-6"
    >
      <h2 className="text-white text-2xl font-bold mb-2">Update User</h2>

      <input
        {...register("username")}
        className="w-full p-3 text-lg rounded-md border hover:text-red-500 border-gray-700 bg-zinc-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        type="text"
        placeholder="John Doe"
      />
      <input
        {...register("email")}
        className="w-full p-3 text-lg rounded-md border hover:text-red-500 border-gray-700 bg-zinc-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        type="email"
        placeholder="johndoe123@email.com"
      />
      <input
        {...register("password")}
        className="w-full p-3 text-lg rounded-md border border-gray-700 bg-zinc-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        type="password"
        placeholder="••••••••"
      />

      <button
        type="submit"
        className="w-full bg-blue-400 hover:bg-blue-700 hover:text-black text-white font-semibold py-3 rounded-md shadow transition"
      >
        Update User
      </button>
    </form>

    {/* Delete Section */}
    <div className="w-full lg:w-1/3 flex items-center justify-center">
      <button
        onClick={DeleteHandler}
        type="button"
        className="w-full bg-red-600 hover:bg-red-700 hover:text-black text-white font-semibold py-3 mr-3 rounded-md shadow transition"
      >
        Delete User
      </button>
      <button
        onClick={LogoutHandler}
        type="button"
        className="w-full bg-red-500 hover:bg-red-700 hover:text-black text-white font-semibold py-3 rounded-md shadow transition"
      >
        Logout User
      </button>
    </div>
  </div>
</div>
  ) : (
    "Loading...."
  );
};

export default UserProfile;
