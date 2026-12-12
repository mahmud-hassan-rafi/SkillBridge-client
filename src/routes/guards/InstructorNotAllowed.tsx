import React, { useEffect } from "react";
import { useAppSelector } from "@stores/hooks";
import { useNavigate } from "react-router-dom";

function InstructorNotAllowed({ children }) {
  const user = useAppSelector((state) => state.auth.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role === "instructor") {
      navigate("/instructor/dashboard", { replace: true });
    }
  }, [user, navigate]);

  return <>{children}</>;
}

export default InstructorNotAllowed;
