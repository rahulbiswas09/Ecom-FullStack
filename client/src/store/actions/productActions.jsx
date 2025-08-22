import { toast } from "react-toastify";
import axios from "../../apis/axiosConfig";
import { loadproduct } from "../reducers/productSlice";



export const asyncloadproducts = ()=> async (dispatch , getState)=>{

    try {
        const {data} =await axios.get("/products");
        dispatch(loadproduct(data))
    } catch (error) {
        console.log(error.message);
        toast.error(error.message)
    }
}

export const asynccreateproduct = (product) => async (dispatch, getState) => {
  try {
    await axios.post("/products",product);
    dispatch(asyncloadproducts())
  } catch (error) {
    console.log("Failed to load user:", error);
  }
};
export const asyncupdateproduct = (id ,product) => async (dispatch, getState) => {
  try {
    await axios.patch("/products/"+id,product);
    dispatch(asyncloadproducts())
  } catch (error) {
    console.log("Failed to load user:", error);
  }
};

export const asyncdeleteproduct = (id) => async (dispatch, getState) => {
  try {
    await axios.delete("/products/"+id);
    dispatch(asyncloadproducts());
  } catch (error) {
    console.log("Failed to load user:", error);
  }
};
