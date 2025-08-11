import React from "react";
import { TextField, InputAdornment, styled } from "@mui/material";
import ErrorIcon from "@mui/icons-material/Error";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

// Estilo para mantener fondo transparente y validaciones personalizadas
const CustomTextField = styled(TextField)({
  "& .MuiInputBase-root": {
    backgroundColor: "transparent !important",
  },
  "& .MuiInputAdornment-root": {
    backgroundColor: "transparent !important",
  },
  "& .MuiOutlinedInput-root.Mui-error .MuiOutlinedInput-notchedOutline": {
    borderColor: "#e40412",
  },
  "& .MuiOutlinedInput-root.Mui-focused.Mui-error .MuiOutlinedInput-notchedOutline": {
    borderColor: "#e40412",
  },
  "& .MuiOutlinedInput-root.Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline": {
    borderColor: "#3c9de5",
  },
});

const ValidatedTextField = ({
  label,
  name,
  value,
  onChange,
  onBlur,
  touched,
  type = "text",
  required = true,
  min,
  max,
}) => {
  const isTouched = touched;
  const isEmpty = value === "";

  const isInvalid = () => {
    if (required && isEmpty) return true;

    if (type === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return !emailRegex.test(value.trim());
    }

    if (type === "number") {
      const numberValue = parseFloat(value);
      if (isNaN(numberValue)) return true;
      if (min !== undefined && numberValue < min) return true;
    }

    if (type === "date") {
      const selectedDate = new Date(value);
      if (isNaN(selectedDate)) return true;
      if (min && selectedDate < new Date(min)) return true;
      if (max && selectedDate > new Date(max)) return true;
    }

    return false;
  };

  const error = isTouched && isInvalid();

  const getHelperText = () => {
    if (!error) return "";
    if (required && isEmpty) return `El campo ${label.toLowerCase()} es obligatorio`;
    if (type === "email") return "Correo inválido";
    if (type === "number") return `Debe ser un número válido${min ? ` y mayor o igual a ${min}` : ""}`;
    if (type === "date") {
      if (isNaN(new Date(value))) return "Fecha inválida";
      if (min && new Date(value) < new Date(min)) return `Debe ser posterior a ${min}`;
      if (max && new Date(value) > new Date(max)) return `Debe ser anterior a ${max}`;
    }
    return "Valor inválido";
  };

  return (
    <CustomTextField
      label={label}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      error={error}
      helperText={getHelperText()}
      fullWidth
      margin="normal"
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            {error ? (
              <ErrorIcon color="error" />
            ) : (
              isTouched && !isInvalid() && <CheckCircleIcon sx={{ color: "#3c9de5" }} />
            )}
          </InputAdornment>
        ),
      }}
      InputLabelProps={type === "date" ? { shrink: true } : {}}
    />
  );
};

export default ValidatedTextField;
