import cardStyle from "./card.module.css"

export default function Card({ item, onAdd }) {
    return <div className={cardStyle.card}>
        <h1>{item.title}</h1>
        <img src={item.path}
            alt={item.title} />
        <p>
            Цена: {item.price} руб.
        </p>
        <span className={cardStyle.cardBtn}
            onClick={() => onAdd(item)}>
            Добавить в корзину
        </span>
    </div>
}