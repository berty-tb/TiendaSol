import styles from './Header.module.css'
import {Person, Search, ShoppingCart} from "@mui/icons-material";
import {Badge, IconButton, Menu, MenuItem} from "@mui/material";
import NotificationsIcon from '@mui/icons-material/Notifications';
import {useContext, useEffect, useState} from "react";
import {UserContext} from "../../hooks/UserContext";
import {useNotifications} from "../../hooks/NotificationsContext";
import {useLocation, useNavigate} from "react-router-dom";

const Header = () => {
  const {user, logout} = useContext(UserContext);
  const {count} = useNotifications();
  const navigate = useNavigate();
  const location = useLocation();

  const [anchor, setAnchor] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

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

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearchTerm(params.get('titulo') || '');
  }, [location.search]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchTerm.trim();

    if (trimmed) {
      navigate(`/productos?titulo=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/productos');
    }
  };


  return (
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.logo}>
            <span className={styles.logoText}>Tienda<b>Sol</b></span>
          </div>

          <form className={styles.searchContainer} onSubmit={handleSearchSubmit} role="search">
            <button type="submit" className={styles.searchButton} aria-label="Buscar productos">
              <Search className={styles.searchIcon}/>
            </button>
            <input
                type="text"
                className={styles.searchInput}
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
            />
          </form>
          <div className={styles.actions}>
            {user ? (
                <>
                  <div className={styles.actionsGroup}>
                    <IconButton
                        aria-label="carrito de compras"
                        className={styles.actionButton}
                    >
                      <Badge
                          badgeContent={3}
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
                        <ShoppingCart/>
                      </Badge>
                    </IconButton>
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