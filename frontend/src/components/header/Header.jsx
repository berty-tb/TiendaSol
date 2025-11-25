import styles from "./Header.module.css"
import {Person, Search} from "@mui/icons-material";
import {Badge, IconButton, Menu, MenuItem} from "@mui/material";
import NotificationsIcon from '@mui/icons-material/Notifications';
import {useUser} from "../../context/UserContext";
import {useNotifications} from "../../context/NotificationsContext";
import CartIconButton from "../../features/cart/CartIconButton";
import {useProductSearch} from "../../hooks/useProductSearch";
import {useUserMenu} from "../../hooks/useUserMenu";
import {useNavigate} from "react-router-dom";

const Header = () => {
  const {user} = useUser();
  const {count} = useNotifications();
  const navigate = useNavigate();

  const {searchTerm, setSearchTerm, handleSearchSubmit, isOpen, selectSuggestion, suggestions} = useProductSearch();
  const {menuProps, handleOpen, handleMenuClick} = useUserMenu();

  const handleLogoClick = () => {
    navigate('/');
  };

  return (
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.logo} onClick={handleLogoClick}>
            <span className={styles.logoText}>Tienda<b>Sol</b></span>
          </div>

          <form className={styles.searchContainer} onSubmit={handleSearchSubmit} role="search">
            <button type="submit" className={styles.searchButton}>
              <Search className={styles.searchIcon}/>
            </button>

            <div className={styles.wrapper}>
              <input
                  type="text"
                  className={styles.searchInput}
                  placeholder="Buscar productos..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
              />

              {isOpen && suggestions.length > 0 && (
                  <ul className={styles.suggestions}>
                    {suggestions.map(s => (
                        <li key={s.id} onClick={() => selectSuggestion(s.nombre)}>
                          {s.nombre}
                        </li>
                    ))}
                  </ul>
              )}
            </div>
          </form>

          <div className={styles.actions}>
            <CartIconButton className={styles.actionButton}/>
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
                        onClick={handleOpen}
                        className={styles.actionButton}
                    >
                      <Person/>
                    </IconButton>
                    <Menu
                        {...menuProps}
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

