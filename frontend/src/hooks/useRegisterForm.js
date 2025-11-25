import {useState} from "react";
import {useNavigate} from "react-router-dom";
import UserService from "../services/UserService";
import {validateEmail, validateName, validatePassword, validatePhone,} from "../helpers/validators";

export const useRegisterForm = () => {
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [telefono, setTelefono] = useState("");

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const validators = {
    email: validateEmail,
    nombre: validateName,
    password: validatePassword,
    telefono: validatePhone,
  };

  const currentValues = {
    nombre,
    email,
    password,
    telefono,
  };

  const handleNombreChange = (e) => {
    const value = e.target.value;
    setNombre(value);
    setError("");
    if (touched.nombre) {
      setErrors((prev) => ({...prev, nombre: validateName(value)}));
    }
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setError("");
    if (touched.email) {
      setErrors((prev) => ({...prev, email: validateEmail(value)}));
    }
  };

  const handleTelefonoChange = (e) => {
    const value = e.target.value;
    setTelefono(value);
    setError("");
    if (touched.telefono) {
      setErrors((prev) => ({...prev, telefono: validatePhone(value)}));
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setError("");
    if (touched.password) {
      setErrors((prev) => ({...prev, password: validatePassword(value)}));
    }
  };

  const handleBlur = (name) => {
    setTouched((prev) => ({...prev, [name]: true}));
    setErrors((prev) => ({
      ...prev,
      [name]: validators[name](currentValues[name]),
    }));
  };

  const handlePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const newErrors = Object.keys(validators).reduce((acc, key) => {
      acc[key] = validators[key](currentValues[key]);
      return acc;
    }, {});

    setErrors(newErrors);
    setTouched({email: true, password: true, nombre: true, telefono: true});

    if (Object.values(newErrors).some((err) => err)) {
      setError("Por favor corrija los errores antes de continuar");
      return;
    }

    try {
      setLoading(true);
      await UserService.register({
        nombre,
        email,
        password,
        telefono,
        tipo: "Comprador",
      });
      navigate("/login");
    } catch (err) {
      setError(
          err.response?.data?.message ||
          err.message ||
          "Error al registrarse. Por favor intente nuevamente."
      );
    } finally {
      setLoading(false);
    }
  };

  return {
    nombre,
    email,
    password,
    telefono,
    errors,
    touched,
    loading,
    error,
    showPassword,
    handleNombreChange,
    handleEmailChange,
    handleTelefonoChange,
    handlePasswordChange,
    handleBlur,
    handlePasswordVisibility,
    handleSubmit,
  };
};