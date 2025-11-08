import Cart from "../components/cart/Cart";
import { currentCart, clear, deleteById } from "../slice/cartSlice";
import { useDispatch, useSelector } from "react-redux";
import { useCreateOrderMutation } from "../api/picturesApi";

export default function CartPage() {
    const cartData = useSelector(currentCart);
    const dispath = useDispatch();
    const [order] = useCreateOrderMutation();

    console.log(cartData)

    if (!cartData || !cartData.length) {
        return <p>Вы не выбрали ни одной картины</p>
    }

    const handleDeleteById = id => {
        dispath(deleteById(id));
    }

    return <Cart
        items={cartData}
        onClear={() => dispath(clear())}
        onDelete={handleDeleteById}
        onMakeOrder={() => {
            dispath(clear());
            order(cartData);
        }}
    />
}