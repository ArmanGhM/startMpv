import { Navigate } from 'react-router-dom';

const GuestRoute = ({ children }) => {
  const accessToken = localStorage.getItem('accessToken');

  if (accessToken) {
    // کاربر لاگین کرده → هدایت به داشبورد
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default GuestRoute;