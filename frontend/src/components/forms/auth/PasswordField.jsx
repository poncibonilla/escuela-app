import React from "react";
import {
  TextField,
  InputAdornment,
  IconButton
} from "@mui/material";
import { Lock, Visibility, VisibilityOff } from "@mui/icons-material";

const PasswordField = ({ value, onChange, show, toggle }) => (
  <TextField
    label="Contraseña"
    type={show ? "text" : "password"}
    fullWidth
    required
    margin="normal"
    name="password"
    value={value}
    onChange={onChange}
    InputProps={{
      startAdornment: (
        <InputAdornment position="start">
          <Lock />
        </InputAdornment>
      ),
      endAdornment: (
        <InputAdornment position="end">
          <IconButton onClick={toggle} edge="end">
            {show ? <VisibilityOff /> : <Visibility />}
          </IconButton>
        </InputAdornment>
      )
    }}
  />
);

export default PasswordField;
