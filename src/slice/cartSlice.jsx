import { createAsyncThunk, createSelector, createSlice } from "@reduxjs/toolkit"

const initialState = {
    cart: {}
}

// выгрузка из локального хранилища
export const cartLoad = createAsyncThunk(
    'cart/load',
    async () => {
        return localStorage.getItem('cart');
    }
);

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        // добавление картины в корзину
        add: {
            reducer: (state, action) => {
                state.cart[action.payload.id] = action.payload;
                // сохранение в локальнов хранилище
                localStorage.setItem("cart", JSON.stringify(state.cart));
            },
            prepare: (picture) => {
                return { payload: picture }
            }
        },
        // удаление всех картин
        clear(state) {
            state.cart = {};
            // удаление корзины из локального хранилища
            localStorage.removeItem("cart");
        },
        // удаление по id
        deleteById: {
            reducer: (state, action) => {
                delete state.cart[action.payload];
                // обновление локального хранилища
                localStorage.setItem("cart", JSON.stringify(state.cart));
            },
            prepare: (id) => {
                return { payload: id }
            },
        },
    },
    extraReducers: (builder) => {
        builder.addCase(cartLoad.fulfilled, (state, action) => {
            state.cart = action.payload ? JSON.parse(action.payload) : state.cart;
        })
    },
    selectors: {
        currentCart: createSelector(
            (sliceState) => sliceState.cart,
            (cart) => Object.values(cart)
        )
    }
});

export const { add, clear, deleteById } = cartSlice.actions;
export const { currentCart } = cartSlice.selectors;
export default cartSlice.reducer;