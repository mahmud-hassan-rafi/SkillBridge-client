import React from "react";
import { useAppSelector } from "@stores/hooks";
import { Navigate, useLocation } from "react-router-dom";

const NotAllowedIfLoggedIn = ({ children }) => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const location = useLocation();

  if (isAuthenticated) {
    const from = location.state?.from?.pathname;

    return <Navigate to={from || "/"} replace />;
  }

  return children;
};

export default NotAllowedIfLoggedIn;
