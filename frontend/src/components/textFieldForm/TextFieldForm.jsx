import { TextField, InputAdornment, IconButton } from "@mui/material";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import styles from "./TextFieldForm.module.css";
import PhoneEnabledIcon from "@mui/icons-material/PhoneEnabled";

const TextFieldForm = ({
  label,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
  errorMessage,
  touched,
  fieldName,
  autoComplete,
  disabled = false,
  showPassword = false,
  onTogglePasswordVisibility,
  iconType = "default",
}) => {
  const getDefaultIcon = () => {
    switch (iconType) {
      case "nombre":
        return <PersonOutlineIcon className={styles.inputIcon} />;
      case "email":
        return <MailOutlineIcon className={styles.inputIcon} />;
      case "password":
        return <LockOutlinedIcon className={styles.inputIcon} />;
      case "telefono":
        return <PhoneEnabledIcon className={styles.inputIcon} />;
      default:
        return null;
    }
  };

  const showSuccessIcon = touched && !error && value;

  const showDefaultIcon = !touched || error || !value;

  const getEndAdornment = () => {
    if (type === "password" && onTogglePasswordVisibility !== undefined) {
      return (
        <InputAdornment position="end">
          <IconButton
            onClick={onTogglePasswordVisibility}
            edge="end"
            disabled={disabled}
            aria-label={
              showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
            }
            className={styles.visibilityButton}
          >
            {showPassword ? (
              <VisibilityOutlinedIcon className={styles.inputIcon} />
            ) : (
              <VisibilityOffIcon className={styles.inputIcon} />
            )}
          </IconButton>
        </InputAdornment>
      );
    }

    return (
      <InputAdornment position="end">
        {showSuccessIcon && (
          <CheckCircleOutlineIcon className={styles.successIcon} />
        )}
        {showDefaultIcon && getDefaultIcon()}
      </InputAdornment>
    );
  };

  return (
    <div className={styles.field}>
      <TextField
        label={label}
        type={type === "password" && showPassword ? "text" : type}
        fullWidth
        margin="normal"
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        error={!!error && touched}
        helperText={touched && errorMessage}
        autoComplete={autoComplete}
        disabled={disabled}
        slotProps={{
          input: {
            endAdornment: getEndAdornment(),
          },
        }}
        sx={{
          "& .MuiOutlinedInput-root": {
            transition: "all var(--transition-base)",
            "&:hover": {
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "var(--color-border-hover)",
              },
            },
            "&.Mui-focused": {
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "var(--color-accent)",
                borderWidth: "2px",
              },
            },
          },
        }}
      />
    </div>
  );
};

export default TextFieldForm;
