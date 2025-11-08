import cartStyle from "./cart.module.css"
import ItemInCart from "./ItemInCart"

export default function Cart({ items, onDelete, onClear, onMakeOrder }) {
    return <div>
        <div>
            <div>
                Состав корзины
            </div>
            {items.map(item => <ItemInCart key={item.id}
                item={item}
                onDelete={onDelete} />)}
        </div>
        <div className={cartStyle.info}>
            <p>
                Общая сумма: {items.reduce((partialSum, item) => {
                    return partialSum + item.price;
                }, 0)} руб.
            </p>
            <span className={cartStyle.cartBtn}
                onClick={onMakeOrder}>
                Оформить заказ
            </span>
            <span className={cartStyle.cartBtn}
                onClick={onClear}>
                Очистить корзину
            </span>
        </div>
    </div>
}