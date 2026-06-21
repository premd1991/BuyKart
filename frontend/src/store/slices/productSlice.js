import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    products: [],
    product: null,
    loading: false,
    error: null,
};

const productSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        productListRequest: (state) => {
            state.loading = true;
        },
        productListSuccess: (state, action) => {
            state.loading = false;
            state.products = action.payload;
        },
        productListFail: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        productDetailRequest: (state) => {
            state.loading = true;
        },
        productDetailSuccess: (state, action) => {
            state.loading = false;
            state.product = action.payload;
        },
        productDetailFail: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const { 
    productListRequest, 
    productListSuccess, 
    productListFail,
    productDetailRequest,
    productDetailSuccess,
    productDetailFail
} = productSlice.actions;

export default productSlice.reducer;
