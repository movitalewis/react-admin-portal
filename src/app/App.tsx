import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes';
import { AuthProvider } from '../features/auth/auth.provider';


const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes></AppRoutes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
