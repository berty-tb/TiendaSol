import {useEffect, useState} from "react";
import styles from "./Hero.module.css";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

function Hero() {
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    fetch("https://api.unsplash.com/photos/random?query=e commerce&client_id=dIemEo531LyEFGMbc_YxOoT5HzyIXMf1XIG-aRXvtzI")
        .then(res => res.json())
        .then(data => setImageUrl(data.urls.full))
        .catch(err => console.error("Error fetching Unsplash image:", err));
  }, []);

  return (
      <section
          className={styles.hero}
          style={{
            backgroundImage: imageUrl
                ? `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.5)), url(${imageUrl})`
                : "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.5))"
          }}
      >
        <div className={styles.content}>
          <h1 className={styles.title}>Todo lo que necesitás, en un solo lugar</h1>
          <p className={styles.subtitle}>Explorá miles de productos al mejor precio, con envíos rápidos y seguros.</p>
          <button className={styles.cta}>
            <div className={styles.ctaContent}>
              Explorar productos
              <ArrowForwardIcon/>
            </div>
          </button>
        </div>
      </section>
  );
}

export default Hero;

