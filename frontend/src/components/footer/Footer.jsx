import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
      <footer className={styles.container}>
        <div className={styles.left}>
          <div className={styles.brand}>
            <span className={styles.logo} aria-hidden="true">☀️</span>
            <span className={styles.title}>Mi Proyecto</span>
          </div>
          <small className={styles.credits}>
            © {year} TiendaSol. Todos los derechos reservados.
          </small>
        </div>

        <nav className={styles.right} aria-label="Enlaces del pie de página">
          <a className={styles.link} href="#">Inicio</a>
          <a className={styles.link} href="#">Acerca</a>
          <a className={styles.link} href="#">Contacto</a>
        </nav>
      </footer>
  );
};

export default Footer;