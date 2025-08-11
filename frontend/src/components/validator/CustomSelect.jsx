import React from "react";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Checkbox,
  ListItemText,
  OutlinedInput,
  InputAdornment,
  Box,
  Chip,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import ErrorIcon from "@mui/icons-material/Error";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

// Estilos personalizados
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

const CustomSelect = ({
  label,
  labelId,
  name,
  multiple = false,
  value,
  onChange,
  onBlur,
  error = false,
  touched = false,
  helperText = "",
  options = [],
}) => {
  const showError = touched && error;

  return (
    <FormControl fullWidth error={showError} sx={{ mt: 2 }}>
      {label && (
        <InputLabel
          id={labelId}
          shrink={multiple ? value.length > 0 : Boolean(value)}
        >
          {label}
        </InputLabel>
      )}

      <CustomStyledSelect
        labelId={labelId}
        id={name}
        name={name}
        multiple={multiple}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        input={<OutlinedInput label={label} />}
        endAdornment={
          <InputAdornment position="end">
            {showError ? (
              <ErrorIcon color="error" />
            ) : (
              touched && !error && <CheckCircleIcon sx={{ color: "#3c9de5" }} />
            )}
          </InputAdornment>
        }
        renderValue={(selected) => {
          if (multiple && selected.length > 0) {
            return (
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 0.5,
                  mt: 0.5,
                  maxHeight: 80,
                  overflowY: "auto",
                }}
              >
                {selected.map((id) => {
                  const option = options.find((opt) => opt.id === id);
                  return (
                    <Chip
                      key={id}
                      label={option?.nombre || id}
                      sx={{
                        bgcolor: "#3c9de5",
                        color: "white",
                        fontWeight: "bold",
                      }}
                      onMouseDown={(event) => event.stopPropagation()}
                    />
                  );
                })}
              </Box>
            );
          } else if (multiple) {
            return "Selecciona una o más opciones";
          } else {
            const option = options.find((opt) => opt.id === selected);
            return option?.nombre || "";
          }
        }}
      >
        {options.map((option) => (
          <MenuItem key={option.id} value={option.id}>
            {multiple && <Checkbox checked={value.includes(option.id)} />}
            <ListItemText primary={option.nombre} />
          </MenuItem>
        ))}
      </CustomStyledSelect>

      {showError && (
        <Box
          sx={{
            color: "error.main",
            fontSize: "0.75rem",
            mt: 1,
            ml: 1,
            display: "flex",
            alignItems: "center",
            gap: 0.5,
          }}
        >
          {helperText || "Este campo es obligatorio"}
        </Box>
      )}
    </FormControl>
  );
};

export default CustomSelect;
