import { motion } from "framer-motion";
import styles from "./Categories.module.css";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import ComputerIcon from "@mui/icons-material/Computer";
import WatchIcon from "@mui/icons-material/Watch";
import HeadphonesIcon from "@mui/icons-material/Headphones";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";

const categories = [
  {
    id: 1,
    name: "Electrónicos",
    icon: <PhoneAndroidIcon />,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80",
  },
  {
    id: 2,
    name: "Computadoras",
    icon: <ComputerIcon />,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80",
  },
  {
    id: 3,
    name: "Relojes",
    icon: <WatchIcon />,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
  },
  {
    id: 4,
    name: "Audio",
    icon: <HeadphonesIcon />,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
  },
  {
    id: 5,
    name: "Gaming",
    icon: <SportsEsportsIcon />,
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&q=80",
  },
  {
    id: 6,
    name: "Accesorios",
    icon: <ShoppingBagIcon />,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80",
  },
];

const Categories = () => {
  return (
    <section className={styles.categories}>
      <div className={styles.container}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className={styles.title}>Explorar categorías</h2>
          <p className={styles.subtitle}>
            Encuentra lo que buscas en nuestras categorías principales
          </p>

          <div className={styles.grid}>
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                className={styles.categoryCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className={styles.imageWrapper}>
                  <img
                    src={category.image}
                    alt={category.name}
                    className={styles.image}
                  />
                  <div className={styles.overlay}>
                    <div className={styles.iconWrapper}>{category.icon}</div>
                  </div>
                </div>
                <h3 className={styles.categoryName}>{category.name}</h3>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Categories;

