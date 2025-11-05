import Header from "../../components/header/Header";
import Hero from "../../components/hero/Hero";
import ProductCard from "../../components/ProductCard/ProductCard";
import Footer from "../../components/footer/Footer";
import {useEffect, useRef, useState} from "react";
import HomeSkeleton from "../../components/HomeSkeleton/HomeSkeleton";
import styles from "./Home.module.css";
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import {motion} from "framer-motion";

const products = [
  {
    id: 1,
    name: "Auriculares inalámbricos",
    price: "$39.990",
    image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Reloj Smart",
    price: "$54.990",
    image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Zapatillas Urban",
    price: "$47.500",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Mochila Casual",
    price: "$29.900",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Auriculares inalámbricos",
    price: "$39.990",
    image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Reloj Smart",
    price: "$54.990",
    image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    name: "Zapatillas Urban",
    price: "$47.500",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    name: "Mochila Casual",
    price: "$29.900",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80"
  }
]

const Home = () => {
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef(null);
  const cardWidth = 250;
  const itemsPerScroll = 5;

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <HomeSkeleton/>;
  }

  const scroll = (direction) => {
    const {current} = scrollRef;
    if (current) {
      const scrollAmount = cardWidth * itemsPerScroll;
      current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
      <>
        <Header/>
        <Hero/>

        <section className={styles.featured}>
          <div className={styles.container}>
            <motion.section
                initial={{opacity: 0, y: 30}}
                whileInView={{opacity: 1, y: 0}}
                transition={{duration: 0.6, ease: "easeOut"}}
                viewport={{once: true}}
            >
              <h2 className={styles.title}>Productos destacados</h2>
              <p className={styles.subtitle}>Nuestros productos más elegidos por los clientes</p>

              <div className={styles.carouselWrapper}>
                <button onClick={() => scroll("left")} className={styles.scrollBtn}><ArrowBackIosNewIcon/></button>

                <div className={styles.grid} ref={scrollRef}>
                  {products.map(product => (
                      <ProductCard product={product}/>
                  ))}
                </div>

                <button onClick={() => scroll("right")} className={styles.scrollBtn}><ArrowForwardIosIcon/></button>

              </div>

            </motion.section>
          </div>
        </section>
        <Footer/>
      </>
  )
};

export default Home;