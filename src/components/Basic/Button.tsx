import { ButtonProps, Button as MaterialButton } from '@mui/material';

const Button = ({ children, ...restProps }: ButtonProps) => {
  return (
    <MaterialButton
      {...restProps}
      sx={{
        px: 6,
        py: 1,
        fontWeight: 'bold',
        textTransform: 'capitalize',
        fontSize: 20,
        lineHeight: 1.5,
        fontFamily: `Inter, sans-serif`,
        ...restProps.sx,
      }}
    >
      {children}
    </MaterialButton>
  );
};

export default Button;
