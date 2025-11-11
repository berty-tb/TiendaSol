import Header from "../../components/header/Header";
import Hero from "../../components/hero/Hero";
import ProductCard from '../../components/productCard/ProductCard';
import Footer from "../../components/footer/Footer";
import Categories from "../../components/categories/Categories";
import Benefits from "../../components/benefits/Benefits";
import Newsletter from "../../components/newsletter/Newsletter";
import {useEffect, useRef, useState} from "react";
import HomeSkeleton from "../../components/homeSkeleton/HomeSkeleton";
import styles from "./Home.module.css";
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import {motion} from "framer-motion";

const products = [
  {
    id: 1,
    titulo: "Auriculares inalámbricos",
    precio: "$39.990",
    fotos: ["https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=600&q=80"],
    vendedor: "vendor_1",
    nombreVendedor: "TechStore"
  },
  {
    id: 2,
    titulo: "Reloj Smart",
    precio: "$54.990",
    fotos: ["https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=600&q=80"],
    vendedor: "vendor_1",
    nombreVendedor: "TechStore"
  },
  {
    id: 3,
    titulo: "Zapatillas Urban",
    precio: "$47.500",
    fotos: ["https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80"],
    vendedor: "vendor_2",
    nombreVendedor: "SportZone"
  },
  {
    id: 4,
    titulo: "Mochila Casual",
    precio: "$29.900",
    fotos: ["https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80"],
    vendedor: "vendor_3",
    nombreVendedor: "UrbanStyle"
  },
  {
    id: 5,
    titulo: "Auriculares inalámbricos",
    precio: "$39.990",
    fotos: ["https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=600&q=80"],
    vendedor: "vendor_1",
    nombreVendedor: "TechStore"
  },
  {
    id: 6,
    titulo: "Reloj Smart",
    precio: "$54.990",
    fotos: ["https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=600&q=80"],
    vendedor: "vendor_2",
    nombreVendedor: "SportZone"
  },
  {
    id: 7,
    titulo: "Zapatillas Urban",
    precio: "$47.500",
    fotos: ["https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80"],
    vendedor: "vendor_2",
    nombreVendedor: "SportZone"
  },
  {
    id: 8,
    titulo: "Mochila Casual",
    precio: "$29.900",
    fotos: ["https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80"],
    vendedor: "vendor_3",
    nombreVendedor: "UrbanStyle"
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

        <Categories/>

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
                <button
                    onClick={() => scroll("left")}
                    className={styles.scrollBtn}
                    aria-label="Scroll left"
                >
                  <ArrowBackIosNewIcon/>
                </button>

                <div className={styles.grid} ref={scrollRef}>
                  {products.map(product => (
                      <ProductCard key={product.id} product={product}/>
                  ))}
                </div>

                <button
                    onClick={() => scroll("right")}
                    className={styles.scrollBtn}
                    aria-label="Scroll right"
                >
                  <ArrowForwardIosIcon/>
                </button>
              </div>

            </motion.section>
          </div>
        </section>

        <Benefits/>

        <Newsletter/>

        <Footer/>
      </>
  )
};

export default Home;