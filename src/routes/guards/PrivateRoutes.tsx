import { Navigate, Outlet, useLocation } from "react-router-dom";
import Loading from "../../components/common/Loading";
import { authClient } from "../../lib/auth-client";

const PrivateRoutes = ({
  children,
  allowRoles,
  route,
}: {
  children?: React.ReactNode;
  allowRoles?: string[];
  route?: string;
}) => {
  const { data: session, isPending, isRefetching } = authClient.useSession();
  const location = useLocation();
  // Wait for auth check to complete
  if (isPending || isRefetching) {
    return <Loading />;
  }
  if (
    session?.user &&
    allowRoles &&
    !allowRoles.includes(session?.user?.role ?? "")
  ) {
    return <Navigate to={`/`} replace state={{ from: location }} />;
  }
  // If authenticated, render provided children (when used as wrapper)
  if (session?.user) return children ? children : <Outlet />;
  // ${route || "/"}
  // Not authenticated -> redirect to provided route (or root)
  return <Navigate to={`${route || "/"}`} replace state={{ from: location }} />;
};

export default PrivateRoutes;
