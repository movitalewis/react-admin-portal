import { useAuth } from './auth.context';

const LoginPage = () => {
  const { login } = useAuth();

  const handleLogin = (role: 'ADMIN' | 'USER') => {
    login({
      id: '1',
      name: 'John Doe',
      role,
    });
  };

  return (
    <div>
      <h2>Login</h2>
      <button onClick={() => handleLogin('ADMIN')}>Login as Admin</button>
      <button onClick={() => handleLogin('USER')}>Login as User</button>
    </div>
  );
};

export default LoginPage;
