import { toast } from "react-toastify";
import axios from "../../apis/axiosConfig";
import { loaduser, removeuser } from "../reducers/userSlice";

export const asyncloginuser = (user) => async (dispatch, getState) => {
  try {
    const { data } = await axios.get(
      `/users?email=${user.email}&password=${user.password}`
    );
    console.log(data[0]);
    localStorage.setItem("user", JSON.stringify(data[0]));
    dispatch(loaduser(data[0]))
  } catch (error) {
    console.log(error.message);
    toast.error(`${error.message}`);
  }
};

export const asyncregisteruser = (user) => async (dispatch, getState) => {
  try {
    const res = await axios.post("/users", user);
    //
    localStorage.setItem("user", JSON.stringify(res.data));
    dispatch(loaduser(res.data));
    //
    console.log(res);
    toast.success("User registerd successfully");
  } catch (error) {
    console.log(error.message);
    toast.error(`${error.message}`);
  }
};

export const asynclogoutuser = (user) => async (dispatch, getState) => {
  try {
    localStorage.removeItem("user");
    dispatch(removeuser());
    toast.info("User Logged Out!")
  } catch (error) {
    console.log(error);
    toast.error("Failed to log out")
  }
};

// export const asynccurrentuser = () => async (dispatch, getState) => {
//   try {
//     const storedUser = localStorage.getItem("user");
//     const user = storedUser ? JSON.parse(storedUser) : null;
//     if (user) {
//       dispatch(loaduser(user));
//     } else {
//       toast.info("Login Now");
//     }
//   } catch (error) {
//     console.log("Failed to load user:", error);
//   }
// };

export const asynccurrentuser = () => async (dispatch, getState) => {
  try {
    const storedUser = localStorage.getItem("user");
    if (storedUser && storedUser !== "undefined") {
      const user = JSON.parse(storedUser);
      dispatch(loaduser(user));
    } else {
      toast.info("Login Now");
    }
  } catch (error) {
    console.log("Failed to load user:", error);
  }
};



export const asyncupdateuser = (id, user) => async (dispatch, getState) => {
  try {
      const { data } = await axios.patch(`/users/${id}`, user);
      localStorage.setItem("user", JSON.stringify(data));
      dispatch(asynccurrentuser());
      console.log("User Updated!");
  } catch (error) {
      console.log(error);
  }
};

export const asyncdeleteuser = (id) => async (dispatch, getState) => {
  try {
    await axios.delete("/users/"+id);
    dispatch(asynclogoutuser());
  } catch (error) {
    console.log("Failed to load user:", error);
  }
};
