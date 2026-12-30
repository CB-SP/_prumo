import '../../../styles/tokens.css'
import style from './NavbarDesktop.module.css'
import { navigation } from "../../../config/Navigation";
import NavItem from "../NavItem/NavItem";
import logo from '../../../../public/prumo-logo.png'
import { LuHardHat } from "react-icons/lu";

export default function NavbarDesktop() {
    return (
        <aside className={style.sideBar}>
            <div className={style.logoSection}>
                <div className={style.logo}>
                    <img src={logo} alt="" />
                </div>
                <h3>Prumo</h3>
            </div>
            <div className={style.company}>
                <LuHardHat className={style.icon}/>
                <h4>Estaleiro MFC</h4>
            </div>
            <nav className={style.nav}>
                {navigation.map(({ label, path, icon }) => (
                    <NavItem key={path} path={path} label={label} icon={icon} />
                ))}
            </nav>
        </aside>
    )
}