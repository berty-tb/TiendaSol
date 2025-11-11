import {validateEmail, validatePassword} from "../helpers/validators";
import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {useUser} from "../context/UserContext";

const useLoginForm = () => {
  const navigate = useNavigate();
  const {login} = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [touched, setTouched] = useState({email: false, password: false});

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
    setTouched((prev) => ({...prev, [field]: true}));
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

    setTouched({email: true, password: true});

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

  return {
    handleSubmit,
    error,
    handleEmailChange,
    handleBlur,
    emailError,
    handlePasswordChange,
    passwordError,
    handlePasswordVisibility,
    password,
    loading,
    email,
    touched,
    showPassword,
    navigate
  };
}

export default useLoginForm;