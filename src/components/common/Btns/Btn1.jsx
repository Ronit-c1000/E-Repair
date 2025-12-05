import React from "react";
import "./Btn1.css";

export const Button = ({
  children,
  onClick,
  type = "button",
  disabled = false,
  className,
  ...rest
}) => (
  <button
    className={` ${className} btn btn-primary`}
    onClick={onClick}
    type={type}
    disabled={disabled}
    {...rest}
  >
    {children}
  </button>
);

export default Button;
