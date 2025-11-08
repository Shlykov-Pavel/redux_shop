import { NavLink } from "react-router-dom"

export default function Menu({ links }) {
    return <div className="Menu">
        {links.map(link => <NavLink key={link.url} to={link.url}>{link.text}</NavLink>)}
    </div>
}