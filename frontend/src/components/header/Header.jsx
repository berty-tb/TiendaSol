import styles from "./Header.module.css"
// ... tus imports (Person, Search, etc)
import {useProductSearch} from "../../hooks/useProductSearch";
import {useUserMenu} from "../../hooks/useUserMenu";
import {useNavigate} from "react-router-dom";
import {useUser} from "../../context/UserContext";
import {useNotifications} from "../../context/NotificationsContext";
import {Search} from "@mui/icons-material";

const Header = () => {
  const {user} = useUser();
  const {count} = useNotifications();
  const navigate = useNavigate();

  const {
    searchTerm,
    setSearchTerm,
    handleSearchSubmit,
    isOpen,
    selectSuggestion,
    suggestions,
    wrapperRef,
    setIsOpen,
  } = useProductSearch();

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

          {/* 2. Asignamos la ref al formulario o al div que envuelve input+lista */}
          <form
              className={styles.searchContainer}
              onSubmit={handleSearchSubmit}
              role="search"
              ref={wrapperRef}
          >
            <button type="submit" className={styles.searchButton}>
              <Search className={styles.searchIcon}/>
            </button>

            <div className={styles.wrapper}>
              <input
                  type="text"
                  className={styles.searchInput}
                  placeholder="Buscar productos..."
                  value={searchTerm}
                  // Añadimos onFocus para que si vuelves a tocar el input, se reabran si hay texto
                  onFocus={() => {
                    if (searchTerm && suggestions.length > 0) setIsOpen(true);
                  }}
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

          {/* ... resto del código (actions, userMenu, etc) igual ... */}
          <div className={styles.actions}>
            {/* ... */}
          </div>
        </div>
      </header>
  )
}
export default Header;