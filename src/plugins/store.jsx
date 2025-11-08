import { configureStore } from "@reduxjs/toolkit";
import { picturesApi } from "../api/picturesApi";
import cartReducer from "../slice/cartSlice"

export const store = configureStore({
    reducer: {
        cart: cartReducer,
        [picturesApi.reducerPath]: picturesApi.reducer
    },
    middleware: (getDefaultMiddleWare) =>
        getDefaultMiddleWare().concat(picturesApi.middleware)
});