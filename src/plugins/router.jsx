import App from "../App"
import { createBrowserRouter } from "react-router-dom"
import PicturePage from "../pages/picture-page";
import CartPage from "../pages/cart-page";

const routes = [
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true
            },
            {
                path: ":genre",
                element: <PicturePage />
            },
            {
                path: "cart",
                element: <CartPage />
            }
        ]
    }
]

export const router = createBrowserRouter(routes);

