import { useAuth } from './auth.hook';

const LoginPage = () => {
  const { login } = useAuth();

  const handleLogin = () => {
    login({
      id: '1',
      email: 'john@example.com',
      role: 'admin',
    });
  };

  return (
    <button className="btn btn-primary" onClick={handleLogin}>
      Login
    </button>
  );
};

export default LoginPage;
