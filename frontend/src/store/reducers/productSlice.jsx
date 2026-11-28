import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    products: [],
};

const productSlice = createSlice({
    name: "product",
    initialState,
    reducers: {
        loadproduct: (state, action) => {
            state.products = action.payload;
        },
       lazyloadproduct: (state, action) => {
    const existingIds = new Set(state.products.map((product) => product.id));
    const newProducts = action.payload.filter(
        (product) => !existingIds.has(product.id)
    );

    state.products.push(...newProducts);
},
    },
});
export default productSlice.reducer;
export const { lazyloadproduct, loadproduct } = productSlice.actions;