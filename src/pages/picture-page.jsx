import { useGetPicturesByGenreQuery } from "../api/picturesApi";
import CardList from "../components/card/CardList";
import { useParams } from "react-router-dom";
import Loader from "../components/loading/Loader";
import { add, deleteById } from "../slice/cartSlice";
import { useDispatch } from "react-redux";

export default function PicturePage() {
    const { genre } = useParams();
    const dispath = useDispatch();
    const { data: pictures, error, isLoading } = useGetPicturesByGenreQuery(genre);

    if (isLoading) {
        return <Loader count={3} />;
    }

    if (error) {
        return <div>Error: {error?.data}</div>
    }

    const handleAddToCart = picture => {
        console.log("Add to cart")
        dispath(add(picture));
    }

    const handleDeleteFromCart = id => {
        dispath(deleteById(id));
    }

    return <div className="App">
        <CardList items={pictures}
            onAdd={handleAddToCart}
            onDelete={handleDeleteFromCart} />
    </div>
}