import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import styles from "./Hero.module.css";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();
  const [imageUrl, setImageUrl] = useState("");
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    fetch(
      "https://api.unsplash.com/photos/random?query=ecommerce&client_id=dIemEo531LyEFGMbc_YxOoT5HzyIXMf1XIG-aRXvtzI"
    )
      .then((res) => res.json())
      .then((data) => {
        setImageUrl(data.urls.full);
        const img = new Image();
        img.src = data.urls.full;
        img.onload = () => setImageLoaded(true);
      })
      .catch((err) => console.error("Error fetching Unsplash image:", err));
  }, []);

  const handleShowProduct = () => {
    navigate("/productos");
  };

  const stats = [
    { icon: <LocalShippingIcon />, text: "Envío gratis" },
    { icon: <VerifiedUserIcon />, text: "50k+ clientes" },
    { icon: <TrendingUpIcon />, text: "Miles de productos" },
  ];

  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: imageUrl
          ? `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.5)), url(${imageUrl})`
          : "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.5))",
      }}
    >
      {!imageLoaded && imageUrl && <div className={styles.imageLoader} />}

      <div className={styles.decorativeElements}>
        <div className={styles.circle1}></div>
        <div className={styles.circle2}></div>
        <div className={styles.circle3}></div>
      </div>

      <div className={styles.content}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className={styles.badge}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className={styles.badgeText}>✨ Ofertas exclusivas</span>
          </motion.div>

          <h1 className={styles.title}>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Todo lo que necesitás,
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className={styles.titleHighlight}
            >
              en un solo lugar
            </motion.span>
          </h1>

          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Explorá miles de productos al mejor precio, con envíos rápidos y
            seguros.
          </motion.p>

          <motion.div
            className={styles.ctaGroup}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <button className={styles.cta} onClick={handleShowProduct}>
              <div className={styles.ctaContent}>
                Explorar productos
                <ArrowForwardIcon />
              </div>
            </button>
          </motion.div>

          <motion.div
            className={styles.stats}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            {stats.map((stat, index) => (
              <div key={index} className={styles.statItem}>
                <div className={styles.statIcon}>{stat.icon}</div>
                <span className={styles.statText}>{stat.text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 1,
          delay: 1.2,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      >
        <KeyboardArrowDownIcon />
        <span>Desplázate para explorar</span>
      </motion.div>
    </section>
  );
}

export default Hero;
