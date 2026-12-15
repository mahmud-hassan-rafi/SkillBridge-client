import "react-quill/dist/quill.snow.css";
import Loading from "@components/common/Loading";
import AppRoutes from "@routes/AppRoutes";
import { RouterProvider } from "react-router-dom";
import { authClient } from "./lib/auth-client";

const App = () => {
  const { isPending, isRefetching } = authClient.useSession();
  const loading = isPending || isRefetching;

  return !loading ? (
    <RouterProvider router={AppRoutes(loading)} />
  ) : (
    <Loading />
  );
};

export default App;
