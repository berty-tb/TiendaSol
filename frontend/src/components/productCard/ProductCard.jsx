import styles from './ProductCard.module.css'

const ProductCard = ({product}) => {
  return (
      <div key={product.id} className={styles.card}>
        <div className={styles.imageWrapper}>
          <img src={product.image} alt={product.titulo} className={styles.image}/>
        </div>
        <h3 className={styles.name}>{product.titulo}</h3>
        <p className={styles.price}>{product.precio}</p>
        <button className={styles.button}>Ver producto</button>
      </div>
  )
}

export default ProductCard;
