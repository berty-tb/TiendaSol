import styles from "./Footer2.module.css"

const Footer2 = () => {
  return (
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.brand}>
            <h3 className={styles.brandName}>TiendaSol</h3>
            <p className={styles.brandTagline}>Hecho por y para los consumidores</p>
          </div>

          <div className={styles.links}>
            <div className={styles.linkGroup}>
              <h4 className={styles.linkTitle}>Ayuda</h4>
              <ul className={styles.linkList}>
                <li>
                  <a href="#" className={styles.link}>
                    Contacto
                  </a>
                </li>
                <li>
                  <a href="#" className={styles.link}>
                    Envíos
                  </a>
                </li>
                <li>
                  <a href="#" className={styles.link}>
                    Devoluciones
                  </a>
                </li>
              </ul>
            </div>

            <div className={styles.linkGroup}>
              <h4 className={styles.linkTitle}>Legal</h4>
              <ul className={styles.linkList}>
                <li>
                  <a href="#" className={styles.link}>
                    Términos y Condiciones
                  </a>
                </li>
                <li>
                  <a href="#" className={styles.link}>
                    Política de Privacidad
                  </a>
                </li>
                <li>
                  <a href="#" className={styles.link}>
                    Cookies
                  </a>
                </li>
              </ul>
            </div>

            <div className={styles.linkGroup}>
              <h4 className={styles.linkTitle}>Empresa</h4>
              <ul className={styles.linkList}>
                <li>
                  <a href="#" className={styles.link}>
                    Sobre Nosotros
                  </a>
                </li>
                <li>
                  <a href="#" className={styles.link}>
                    Trabaja con Nosotros
                  </a>
                </li>
                <li>
                  <a href="#" className={styles.link}>
                    Blog
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>© 2025 TiendaSol. Todos los derechos reservados.</p>
        </div>
      </footer>
  )
}

export default Footer2;