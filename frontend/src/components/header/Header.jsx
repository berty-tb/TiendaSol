import styles from './Header.module.css'
import {Person, Search, ShoppingCart} from "@mui/icons-material";
import {Badge, IconButton} from "@mui/material";
import NotificationsIcon from '@mui/icons-material/Notifications';
import {useContext} from "react";
import {UserContext} from "../../hooks/UserContext";
import AccountCircleIcon from "@mui/icons-material/AccountCircle"

const Header = () => {
  const {user, logout} = useContext(UserContext);
  return (
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.logo}>
            <span className={styles.logoText}>Tienda<b>Sol</b></span>
          </div>

          <div className={styles.searchContainer}>
            <Search className={styles.searchIcon}/>
            <input
                type="text"
                className={styles.searchInput}
                placeholder="Buscar productos..."
            />
          </div>
          <div className={styles.actions}>
            <IconButton aria-label="carrito de compras">
              <Badge badgeContent={3} color="primary">
                <ShoppingCart/>
              </Badge>
            </IconButton>
            <IconButton aria-label="Notificaciones de usuario">
              <Badge badgeContent={3} color="primary">
                <NotificationsIcon/>
              </Badge>
            </IconButton>
            {user ? (
                    <>
                      <IconButton aria-label="Perfil de usuario">
                        <Person/>
                      </IconButton>
                    </>
                ) :
                (
                    <>
                      <a href="/login">Iniciar sesión</a>
                      <a href="/register">Registrarse</a>
                      <AccountCircleIcon/>
                    </>
                )}
          </div>
        </div>
      </header>
  )
}

export default Header;