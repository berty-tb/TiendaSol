export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    return "El correo electrónico es requerido";
  }
  if (!emailRegex.test(email)) {
    return "Por favor ingrese un correo electrónico válido";
  }
  return "";
};

export const validatePassword = (password) => {
  if (!password) {
    return "La contraseña es requerida";
  }
  if (password.length < 6) {
    return "La contraseña debe tener al menos 6 caracteres";
  }
  return "";
};

export const validateName = (name) => {
  const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
  if (!name) {
    return "El nombre es requerido";
  }
  if (name.trim().length < 2) {
    return "El nombre debe tener al menos 2 caracteres";
  }
  if (!nameRegex.test(name.trim())) {
    return "Por favor ingrese un nombre válido (solo letras y espacios)";
  }
  return "";
};

export const validatePhone = (phone) => {
  const phoneRegex = /^[+]?\d{1,4}?[-.\s]?\(?\d{2,4}\)?[-.\s]?\d{3,4}[-.\s]?\d{3,4}$/;

  if (!phone) {
    return "El telefono es requerido";
  }

  if (!phoneRegex.test(phone)) {
    return "Por favor ingrese un numero de telefono válido";
  }
};
