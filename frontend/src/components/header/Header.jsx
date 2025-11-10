import styles from './Header.module.css'
import {Person, Search} from "@mui/icons-material";
import {Badge, IconButton, Menu, MenuItem} from "@mui/material";
import NotificationsIcon from '@mui/icons-material/Notifications';
import {useState} from "react";
import {useUser} from "../../context/UserContext";
import {useNotifications} from "../../context/NotificationsContext";
import CartIconButton from "../../features/cart/CartIconButton";

const Header = () => {
  const {user, logout} = useUser();
  const {count} = useNotifications();

  const [anchor, setAnchor] = useState(null);

  const handleClick = (event) => {
    setAnchor(event.currentTarget)
  }
  const handleClose = () => {
    setAnchor(null)
  }

  const handleMenuClick = (option) => {
    handleClose();
    if (option === 'logout') {
      logout();
    }
  };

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
            <CartIconButton className={styles.actionButton} />
            {user ? (
                <>
                  <div className={styles.actionsGroup}>
                    <IconButton
                        aria-label="Notificaciones de usuario"
                        className={styles.actionButton}
                    >
                      <Badge
                          badgeContent={count}
                          color="primary"
                          sx={{
                            '& .MuiBadge-badge': {
                              backgroundColor: 'var(--color-accent)',
                              color: 'white',
                              fontWeight: 'bold',
                              fontSize: '0.7rem',
                            }
                          }}
                      >
                        <NotificationsIcon/>
                      </Badge>
                    </IconButton>
                  </div>
                  <div className={styles.userMenu}>
                    <IconButton
                        aria-label="Perfil de usuario"
                        onClick={handleClick}
                        className={styles.actionButton}
                    >
                      <Person/>
                    </IconButton>
                    <Menu
                        anchorEl={anchor}
                        open={Boolean(anchor)}
                        onClose={handleClose}
                        PaperProps={{
                          sx: {
                            mt: 1.5,
                            minWidth: 200,
                            borderRadius: 'var(--radius-lg)',
                            boxShadow: 'var(--shadow-lg)',
                            border: '1px solid var(--color-border)',
                            '& .MuiMenuItem-root': {
                              padding: 'var(--spacing-sm) var(--spacing-md)',
                              transition: 'all var(--transition-base)',
                              '&:hover': {
                                backgroundColor: 'var(--color-accent-light)',
                                color: 'var(--color-accent)',
                              }
                            }
                          }
                        }}
                    >
                      <MenuItem onClick={() => handleMenuClick('profile')}>
                        Perfil
                      </MenuItem>
                      <MenuItem onClick={() => handleMenuClick('orders')}>
                        Mis pedidos
                      </MenuItem>
                      <MenuItem onClick={() => handleMenuClick('logout')}>
                        Cerrar sesión
                      </MenuItem>
                    </Menu>
                  </div>
                </>
            ) : (
                <>
                  <a href="/login" className={styles.loginLink}>
                    Iniciar sesión
                  </a>
                  <a href="/register">
                    Registrarse
                  </a>
                </>
            )}
          </div>
        </div>
      </header>
  )
}
export default Header;