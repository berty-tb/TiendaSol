import {useState} from "react";
import {useNavigate} from "react-router-dom";
import UserService from "../services/UserService";
import {validateEmail, validateName, validatePassword, validatePhone,} from "../helpers/validators";

export const useRegisterForm = () => {
  const navigate = useNavigate();

  // estados de inputs
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    password: "",
    telefono: "",
  });

  // errores y estado de cada campo
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Validaciones
  const validators = {
    email: validateEmail,
    nombre: validateName,
    password: validatePassword,
    telefono: validatePhone,
  };

  const handleChange = (e) => {
    const {name, value} = e.target;
    setForm((prev) => ({...prev, [name]: value}));
    setError("");

    if (touched[name]) {
      setErrors((prev) => ({...prev, [name]: validators[name](value)}));
    }
  };

  const handleBlur = (name) => {
    setTouched((prev) => ({...prev, [name]: true}));
    setErrors((prev) => ({...prev, [name]: validators[name](form[name])}));
  };

  const handlePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const newErrors = Object.keys(validators).reduce((acc, key) => {
      acc[key] = validators[key](form[key]);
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
        ...form,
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
    form,
    errors,
    touched,
    loading,
    error,
    showPassword,
    handleChange,
    handleBlur,
    handlePasswordVisibility,
    handleSubmit,
  };
};
