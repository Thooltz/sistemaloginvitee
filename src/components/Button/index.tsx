import React from "react";
import * as C from "./style";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  Text: string;                         
  Type?: "button" | "submit" | "reset"; 
}

const Button: React.FC<ButtonProps> = ({ Text, onClick, Type = "button", ...rest }) => {
  return (
    <C.Button type={Type} onClick={onClick} {...rest}>
      {Text}
    </C.Button>
  );
};

export default Button;
