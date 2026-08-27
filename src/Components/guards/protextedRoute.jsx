import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const accessToken = localStorage.getItem('accessToken');

  if (!accessToken) {
    // هنوز لاگین نکرده → صفحه ورود
    return <Navigate to="/LoginRegister" replace />;
  }

  return children;
};

export default ProtectedRoute;