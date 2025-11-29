// Login.tsx
// Trang đăng nhập cho hệ thống Nutrition Assessment System
import React from "react";
import { useNavigate } from "react-router";
import LoginForm from "../../features/auth/components/LoginForm";
import { useAuth } from "../../features/auth/useAuth";

const LoginRoute: React.FC = () => {
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (creds: { email: string; password: string }) => {
    try {
      await login(creds);
      // redirect sau khi login thành công
      navigate('/');
    } catch (e) {
      // error đã được set trong hook
    }
  };

  return <LoginForm onSubmit={handleSubmit} loading={loading} error={error} />;
};

export default LoginRoute;
