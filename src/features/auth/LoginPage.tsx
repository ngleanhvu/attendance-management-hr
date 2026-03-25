import { Container } from "@mui/material";
import LoginForm from "./LoginForm";

const LoginPage = () => {
  return (
    <Container sx={{background: (theme) => theme.palette.primary.main}}>
     
        <LoginForm />

    </Container>
  );
};

export default LoginPage