import { motion } from "framer-motion";
import styles from "./Benefits.module.css";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import SecurityIcon from "@mui/icons-material/Security";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";

const benefits = [
  {
    id: 1,
    icon: <LocalShippingIcon />,
    title: "Envío gratis",
    description: "En compras superiores a $50.000",
  },
  {
    id: 2,
    icon: <SecurityIcon />,
    title: "Pago seguro",
    description: "Transacciones 100% protegidas",
  },
  {
    id: 3,
    icon: <SupportAgentIcon />,
    title: "Soporte 24/7",
    description: "Estamos aquí para ayudarte",
  },
  {
    id: 4,
    icon: <VerifiedUserIcon />,
    title: "Garantía de calidad",
    description: "Productos verificados y garantizados",
  },
];

const Benefits = () => {
  return (
    <section className={styles.benefits}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              className={styles.benefitCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className={styles.iconWrapper}>{benefit.icon}</div>
              <h3 className={styles.title}>{benefit.title}</h3>
              <p className={styles.description}>{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;

