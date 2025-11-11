import { useState, useEffect } from "react";
import { useUser } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";
import styles from "./Login.module.css";
import { CircularProgress, IconButton } from "@mui/material";
import SunnyIcon from "@mui/icons-material/Sunny";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import TextFieldForm from "../../components/textFieldForm/TextFieldForm";
import {validateEmail, validatePassword} from "../../helpers/validators"

const Login = () => {
  const navigate = useNavigate();
  const { login } = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [touched, setTouched] = useState({ email: false, password: false });

  useEffect(() => {
    if (touched.email) {
      setEmailError(validateEmail(email));
    }
  }, [email, touched.email]);

  useEffect(() => {
    if (touched.password) {
      setPasswordError(validatePassword(password));
    }
  }, [password, touched.password]);

  const handlePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setError("");
    if (touched.email) {
      setEmailError(validateEmail(e.target.value));
    }
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setError("");
    if (touched.password) {
      setPasswordError(validatePassword(e.target.value));
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    if (field === "email") {
      setEmailError(validateEmail(email));
    } else if (field === "password") {
      setPasswordError(validatePassword(password));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (loading) return;

    setTouched({ email: true, password: true });

    const emailErr = validateEmail(email);
    const passwordErr = validatePassword(password);

    setEmailError(emailErr);
    setPasswordError(passwordErr);

    if (emailErr || passwordErr) {
      setError("Por favor corrija los errores antes de continuar");
      return;
    }

    try {
      setLoading(true);
      await login({email, password});
      navigate("/");
    } catch (err) {
      setError(
        err.message ||
          err ||
          "Error al iniciar sesión. Por favor intente nuevamente."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <form
        className={styles.loginCard}
        onSubmit={handleSubmit}
        aria-labelledby="login-title"
        noValidate
      >
        <aside className={styles.leftPanel} aria-hidden="true">
          <div className={styles.brand}>
            <div className={styles.logo}>
              <SunnyIcon />
            </div>
            <h1 className={styles.brandTitle}>Tienda Sol</h1>
            <p className={styles.brandTag}>La tienda que ilumina tu día</p>
          </div>
          <div className={styles.showcase}>
            <div className={styles.showcaseCaption}>
              Encuentra ofertas exclusivas y productos seleccionados.
            </div>
          </div>
        </aside>

        <main className={styles.rightPanel}>
          <div className={styles.header}>
            <IconButton
              onClick={() => navigate("/")}
              className={styles.backButton}
              aria-label="Volver al inicio"
              disabled={loading}
            >
              <ArrowBackIcon />
            </IconButton>
            <div className={styles.row}>
              <h2 id="login-title" className={styles.loginTitle}>
                Iniciar sesión
              </h2>
              <LockOutlinedIcon
                className={styles.lockIcon}
                aria-hidden={true}
              />
            </div>
          </div>

          {error && (
            <div className={styles.alert} role="alert" aria-live="assertive">
              <ErrorOutlineIcon className={styles.alertIcon} />
              <span>{error}</span>
            </div>
          )}

           <TextFieldForm
             label="Correo electrónico"
             type="email"
             value={email}
             onChange={handleEmailChange}
             onBlur={() => handleBlur("email")}
             error={!!emailError}
             errorMessage={emailError}
             touched={touched.email}
             fieldName="email"
             autoComplete="email"
             disabled={loading}
             iconType="email"
           />

           <TextFieldForm
             label="Contraseña"
             type="password"
             value={password}
             onChange={handlePasswordChange}
             onBlur={() => handleBlur("password")}
             error={!!passwordError}
             errorMessage={passwordError}
             touched={touched.password}
             fieldName="password"
             autoComplete="current-password"
             disabled={loading}
             iconType="password"
             showPassword={showPassword}
             onTogglePasswordVisibility={handlePasswordVisibility}
           />

          <button
            type="submit"
            className={styles.loginButton}
            disabled={loading || !!emailError || !!passwordError}
            aria-busy={loading}
          >
            {loading ? (
              <>
                <CircularProgress size={20} className={styles.buttonSpinner} />
                <span>Ingresando...</span>
              </>
            ) : (
              "Ingresar"
            )}
          </button>

          <p className={styles.registerText}>
            ¿No tienes cuenta?{" "}
            <a href="/register" className={styles.registerLink}>
              Regístrate
            </a>
          </p>
        </main>
      </form>
    </div>
  );
};

export default Login;
