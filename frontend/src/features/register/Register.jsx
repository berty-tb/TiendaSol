import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import UserService from "../../services/UserService";
import styles from "./Register.module.css";
import { CircularProgress, IconButton } from "@mui/material";
import SunnyIcon from "@mui/icons-material/Sunny";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import TextFieldForm from "../../components/textFieldForm/TextFieldForm";
import {
  validateEmail,
  validateName,
  validatePassword,
  validatePhone,
} from "../../helpers/validators";

const Register = () => {
  const navigate = useNavigate();
  const [nombre, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [telefono, setPhone] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [nameError, setNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [touched, setTouched] = useState({
    email: false,
    password: false,
    nombre: false,
    telefono: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (touched.email) {
      setEmailError(validateEmail(email));
    }
  }, [email, touched.email]);

  useEffect(() => {
    if (touched.nombre) {
      setNameError(validateName(nombre));
    }
  }, [nombre, touched.nombre]);

  useEffect(() => {
    if (touched.password) {
      setPasswordError(validatePassword(password));
    }
  }, [password, touched.password]);

  useEffect(() => {
    if (touched.telefono) {
      setPhoneError(validatePhone(telefono));
    }
  });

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

  const handleNameChange = (e) => {
    setName(e.target.value);
    setError("");
    if (touched.nombre) {
      setNameError(validateName(e.target.value));
    }
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setError("");
    if (touched.password) {
      setPasswordError(validatePassword(e.target.value));
    }
  };

  const handlePhoneChange = (e) => {
    setPhone(e.target.value);
    setError("");
    if (touched.telefono) {
      setPhoneError(validatePhone(e.target.value));
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    if (field === "email") {
      setEmailError(validateEmail(email));
    } else if (field === "nombre") {
      setNameError(validateName(nombre));
    } else if (field === "password") {
      setPasswordError(validatePassword(password));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (loading) return;

    setTouched({ email: true, password: true, nombre: true, telefono: true });

    const emailErr = validateEmail(email);
    const passwordErr = validatePassword(password);
    const nameErr = validateName(nombre);
    const phoneErr = validatePhone(telefono);

    setEmailError(emailErr);
    setPasswordError(passwordErr);
    setNameError(nameErr);
    setPhoneError(phoneErr);

    if (emailErr || passwordErr || nameErr || phoneErr) {
      setError("Por favor corrija los errores antes de continuar");
      return;
    }

    try {
      setLoading(true);
      await UserService.register({
        nombre,
        email,
        telefono,
        tipo: "Comprador",
        password,
      });
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          err ||
          "Error al registrarse. Por favor intente nuevamente."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.registerContainer}>
      <form
        className={styles.registerCard}
        onSubmit={handleSubmit}
        aria-labelledby="register-title"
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
              Únete a nuestra comunidad y disfruta de ofertas exclusivas y
              productos seleccionados.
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
              <h2 id="register-title" className={styles.registerTitle}>
                Regístrate
              </h2>
              <HowToRegIcon
                className={styles.registerIcon}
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
            label="Nombre completo"
            type="text"
            value={nombre}
            onChange={handleNameChange}
            onBlur={() => handleBlur("nombre")}
            error={!!nameError}
            errorMessage={nameError}
            touched={touched.nombre}
            fieldName="nombre"
            autoComplete="nombre"
            disabled={loading}
            iconType="nombre"
          />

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
            label="Numero de telefono"
            type="text"
            value={telefono}
            onChange={handlePhoneChange}
            onBlur={() => handleBlur("telefono")}
            error={!!phoneError}
            errorMessage={phoneError}
            touched={touched.telefono}
            fieldName="telefono"
            autoComplete="telefono"
            disabled={loading}
            iconType="telefono"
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
            autoComplete="new-password"
            disabled={loading}
            iconType="password"
            showPassword={showPassword}
            onTogglePasswordVisibility={handlePasswordVisibility}
          />

          <button
            type="submit"
            className={styles.registerButton}
            disabled={loading || !!emailError || !!passwordError || !!nameError}
            aria-busy={loading}
          >
            {loading ? (
              <>
                <CircularProgress size={20} className={styles.buttonSpinner} />
                <span>Registrando...</span>
              </>
            ) : (
              "Crear cuenta"
            )}
          </button>

          <p className={styles.loginText}>
            ¿Ya tienes cuenta?{" "}
            <a href="/login" className={styles.loginLink}>
              Inicia sesión
            </a>
          </p>
        </main>
      </form>
    </div>
  );
};

export default Register;
