import axios from "../../api/config";
import { loadproduct } from "../reducers/productSlice";

export const asyncloadproducts = () => async (dispatch) => {
    const { data } = await axios.get("/products");
    dispatch(loadproduct(data));
};

export const asynccreateproduct = (product) => async (dispatch) => {
    await axios.post("/products", product);
    await dispatch(asyncloadproducts());
};

export const asyncupdateproduct = (id, product) => async (dispatch) => {
    await axios.patch(`/products/${id}`, product);
    await dispatch(asyncloadproducts());
};

export const asyncdeleteproduct = (id) => async (dispatch) => {
    await axios.delete(`/products/${id}`);
    await dispatch(asyncloadproducts());
};