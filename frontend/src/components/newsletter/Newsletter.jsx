import { useState } from "react";
import { motion } from "framer-motion";
import styles from "./Newsletter.module.css";
import EmailIcon from "@mui/icons-material/Email";
import SendIcon from "@mui/icons-material/Send";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setEmail("");
      }, 3000);
    }
  };

  return (
    <section className={styles.newsletter}>
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <div className={styles.iconWrapper}>
            <EmailIcon />
          </div>
          <h2 className={styles.title}>Suscríbete a nuestro newsletter</h2>
          <p className={styles.subtitle}>
            Recibe ofertas exclusivas y novedades directamente en tu correo
          </p>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputWrapper}>
              <input
                type="email"
                placeholder="Tu correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
                required
              />
              <button
                type="submit"
                className={styles.button}
                disabled={submitted}
              >
                {submitted ? (
                  "¡Suscrito!"
                ) : (
                  <>
                    Suscribirse
                    <SendIcon className={styles.sendIcon} />
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;

