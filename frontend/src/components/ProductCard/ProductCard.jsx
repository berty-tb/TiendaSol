import styles from './ProductCard.module.css'

const ProductCard = ({product}) => {
  return (
      <div key={product.id} className={styles.card}>
        <div className={styles.imageWrapper}>
          <img src={product.image} alt={product.name} className={styles.image}/>
        </div>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.price}>{product.price}</p>
        <button className={styles.button}>Ver producto</button>
      </div>
  )
}

export default ProductCard;
