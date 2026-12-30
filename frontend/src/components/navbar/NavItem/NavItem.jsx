import { NavLink } from "react-router-dom";
import style from './NavItem.module.css'

export default function NavItem({ path, label, icon: Icon }) {

    return (
        <li className={style.navItem}>
            <NavLink to={path} className={({ isActive }) => isActive ? style.active : style.navLink}>
                <Icon className={style.icon} />
                {label}
            </NavLink>
        </li>
    )
}