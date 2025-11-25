import styles from "./Register.module.css";
import {CircularProgress, IconButton} from "@mui/material";
import SunnyIcon from "@mui/icons-material/Sunny";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import TextFieldForm from "../../components/textFieldForm/TextFieldForm";
import {useRegisterForm} from "../../hooks/useRegisterForm";
import {useNavigate} from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const {
    form,
    errors,
    touched,
    loading,
    error,
    showPassword,
    handleBlur,
    handlePasswordVisibility,
    handleSubmit,
    nombre,
    email,
    password,
    telefono,
    handleEmailChange,
    handleNombreChange,
    handlePasswordChange,
    handleTelefonoChange
  } = useRegisterForm();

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
                <SunnyIcon/>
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
                <ArrowBackIcon/>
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
                  <ErrorOutlineIcon className={styles.alertIcon}/>
                  <span>{error}</span>
                </div>
            )}

            <TextFieldForm
                label="Nombre completo"
                type="text"
                name="nombre"
                value={nombre}
                onChange={handleNombreChange}
                onBlur={() => handleBlur("nombre")}
                error={!!errors.nombre}
                errorMessage={errors.nombre}
                touched={touched.nombre}
                disabled={loading}
                iconType="nombre"
            />

            <TextFieldForm
                label="Correo electrónico"
                type="email"
                name="email"
                value={email}
                onChange={handleEmailChange}
                onBlur={() => handleBlur("email")}
                error={!!errors.email}
                errorMessage={errors.email}
                touched={touched.email}
                disabled={loading}
                iconType="email"
            />

            <TextFieldForm
                label="Número de teléfono"
                type="text"
                name="telefono"
                value={telefono}
                onChange={handleTelefonoChange}
                onBlur={() => handleBlur("telefono")}
                error={!!errors.telefono}
                errorMessage={errors.telefono}
                touched={touched.telefono}
                disabled={loading}
                iconType="telefono"
            />

            <TextFieldForm
                label="Contraseña"
                type="password"
                name="password"
                value={password}
                onChange={handlePasswordChange}
                onBlur={() => handleBlur("password")}
                error={!!errors.password}
                errorMessage={errors.password}
                touched={touched.password}
                disabled={loading}
                iconType="password"
                showPassword={showPassword}
                onTogglePasswordVisibility={handlePasswordVisibility}
            />

            <button
                type="submit"
                className={styles.registerButton}
                disabled={loading}
                aria-busy={loading}
            >
              {loading ? (
                  <>
                    <CircularProgress size={20} className={styles.buttonSpinner}/>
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