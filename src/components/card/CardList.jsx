import cardStyle from "./card.module.css"
import Card from "./Card"

export default function CardList({ items, onAdd }) {
    if (items.length === 0) {
        return <p>Картины данного жанра появятся позже</p>
    }

    return <section>
        {items.map(item => <Card key={item.id}
            onAdd={onAdd}
            item={item} />)}
    </section>
}