import cartStyle from "./cart.module.css"
import deleteButton from "./delete.svg"

export default function ItemInCart({ item, onDelete }) {
    return <div className={cartStyle.itemInCart}>
        <div>
            <span onClick={() => onDelete(item.id)}>
                <img width="15" height="15" src={deleteButton} alt="delete" />
            </span>
        </div>

        <div>
            <img height="50" src={item.path} alt="" />
        </div>

        <div>
            {item.title}
        </div>

        <div>
            Цена: {item.price}
        </div>
    </div>
}