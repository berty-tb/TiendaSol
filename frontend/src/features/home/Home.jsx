import Header from "../../components/header/Header";
import Hero from "../../components/hero/Hero";
import ProductCard from '../../components/productCard/ProductCard';
import Footer from "../../components/footer/Footer";
import Categories from "../../components/categories/Categories";
import Benefits from "../../components/benefits/Benefits";
import Newsletter from "../../components/newsletter/Newsletter";
import {useCallback, useEffect, useRef, useState} from "react";
import HomeSkeleton from "../../components/homeSkeleton/HomeSkeleton";
import styles from "./Home.module.css";
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import {motion} from "framer-motion";
import {products} from "../../constants/ProductosMock";

const Home = () => {
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [productsLoaded, setProductsLoaded] = useState(false); // boolean, no array
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef(null);
  const cardWidth = 300;
  const itemsPerScroll = 5;

  const handleHeroImageLoad = useCallback(() => {
    setHeroLoaded(true);
  }, []);

  useEffect(() => {
    const imagePromises = products.flatMap(p =>
        p.fotos.map(
            (src) =>
                new Promise((resolve) => {
                  const img = new Image();
                  img.src = src;
                  img.onload = resolve;
                  img.onerror = resolve;
                })
        )
    );

    Promise.all(imagePromises).then(() => {
      setProductsLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (productsLoaded && heroLoaded) {
      setLoading(false);
    }
  }, [productsLoaded, heroLoaded]);

  const scroll = (direction) => {
    const {current} = scrollRef;
    if (current) {
      const scrollAmount = cardWidth * itemsPerScroll;
      current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
      <>
        <Header/>
        <Hero onHeroImageLoad={handleHeroImageLoad}/>

        {loading && <HomeSkeleton/>}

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