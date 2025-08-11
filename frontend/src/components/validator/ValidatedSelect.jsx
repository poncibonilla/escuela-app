import React from "react";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormHelperText,
  InputAdornment,
  OutlinedInput,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import ErrorIcon from "@mui/icons-material/Error";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

// Estilo para Select personalizado con validación
const CustomStyledSelect = styled(Select)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    backgroundColor: "transparent",
  },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "#ccc",
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#3c9de5",
  },
  "&.Mui-error .MuiOutlinedInput-notchedOutline": {
    borderColor: "#e40412",
  },
}));

const ValidatedSelect = ({
  label,
  name,
  value,
  onChange,
  onBlur,
  touched,
  options = [],
  multiple = false,
  required = true,
  helperText = "",
}) => {
  const isEmpty = multiple
    ? Array.isArray(value)
      ? value.length === 0
      : true
    : value === "" || value === null;
  const error = touched && required && isEmpty;

  return (
    <FormControl fullWidth margin="normal" error={error} variant="outlined">
      <InputLabel id={`${name}-label`}>{label}</InputLabel>
      <CustomStyledSelect
        labelId={`${name}-label`}
        label={label}
        name={name}
        value={value}
        //onChange={(e) => onChange(e.target.value)} // Solo pasa el valor, no el evento
       onChange={(e) => {
  // Crear un evento simulado con target.name y target.value
  onChange({
    target: {
      name,
      value: e.target.value,
    },
  });
}}
       
        onBlur={onBlur}
        multiple={multiple}
        input={<OutlinedInput label={label} />}
        endAdornment={
          <InputAdornment position="end">
            {error ? (
              <ErrorIcon color="error" />
            ) : (
              touched &&
              !error && <CheckCircleIcon sx={{ color: "#3c9de5" }} />
            )}
          </InputAdornment>
        }
        renderValue={(selected) => {
          if (multiple) {
            if (!Array.isArray(selected)) return "";
            return options
              .filter((opt) => selected.includes(opt.value))
              .map((opt) => opt.label)
              .join(", ");
          }
          const selectedOption = options.find((opt) => opt.value === value);
          return selectedOption ? selectedOption.label : "";
        }}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {multiple && (
              <Checkbox checked={Array.isArray(value) && value.includes(option.value)} />
            )}
            {option.label}
          </MenuItem>
        ))}
      </CustomStyledSelect>

      {error && (
        <FormHelperText>
          {helperText || `El campo ${label.toLowerCase()} es obligatorio`}
        </FormHelperText>
      )}
    </FormControl>
  );
};

export default ValidatedSelect;
