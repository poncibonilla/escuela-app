import React from "react";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  OutlinedInput,
  Chip,
  Box,
  InputAdornment,
} from "@mui/material";
import ErrorIcon from "@mui/icons-material/Error";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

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
}) => {
  // Validación
  const isEmpty = multiple
    ? !Array.isArray(value) || value.length === 0
    : value === "" || value === null;
  const error = touched && required && isEmpty;

  // Manejo de eliminación de chip
  const handleDelete = (chipValue) => {
    if (!Array.isArray(value)) return;
    const newValue = value.filter((v) => v !== chipValue);
    onChange({ target: { name, value: newValue } });
  };

  return (
    <FormControl fullWidth margin="normal" error={error}>
      <InputLabel>{label}</InputLabel>
      <Select
        label={label}
        name={name}
        multiple={multiple}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        input={<OutlinedInput label={label} />}
        renderValue={(selected) => {
          if (multiple && Array.isArray(selected)) {
            return (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {selected.map((val) => {
                  const option = options.find((opt) => opt.value === val);
                  return (
                    <Chip
                      key={val}
                      label={option ? option.label : val}
                      onDelete={() => handleDelete(val)}
                      sx={{
                        backgroundColor: "#3c9de5",
                        color: "white",
                        "& .MuiChip-deleteIcon": { color: "white" },
                      }}
                    />
                  );
                })}
              </Box>
            );
          }
          const selectedOption = options.find((opt) => opt.value === value);
          return selectedOption ? selectedOption.label : "";
        }}
        endAdornment={
          <InputAdornment position="end">
            {error ? (
              <ErrorIcon color="error" />
            ) : (
              touched && !error && <CheckCircleIcon sx={{ color: "#3c9de5" }} />
            )}
          </InputAdornment>
        }
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
      {error && (
        <FormHelperText>
          El campo {label.toLowerCase()} es obligatorio
        </FormHelperText>
      )}
    </FormControl>
  );
};

export default ValidatedSelect;
