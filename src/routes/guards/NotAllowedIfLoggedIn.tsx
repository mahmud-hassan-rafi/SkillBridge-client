import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { authClient } from "../../lib/auth-client";

const NotAllowedIfLoggedIn = ({ children }) => {
  const user = authClient.useSession()?.data?.user;
  const location = useLocation();

  if (user && Object.keys(user).length > 0) {
    const from = location.state?.from?.pathname;

    return <Navigate to={from || "/"} replace />;
  }

  return children;
};

export default NotAllowedIfLoggedIn;
