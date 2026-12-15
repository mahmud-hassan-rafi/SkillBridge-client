import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { authClient } from "../../lib/auth-client";

function InstructorNotAllowed({ children }) {
  const user = authClient?.useSession()?.data?.user;
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role === "instructor") {
      navigate("/instructor/dashboard", { replace: true });
    }
  }, [user, navigate]);

  return <>{children}</>;
}

export default InstructorNotAllowed;
