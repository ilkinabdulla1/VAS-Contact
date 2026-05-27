import { Outlet, Navigate } from "react-router-dom";
import Cookies from "universal-cookie";

const PrivateRoute = () => {
  const authUserData = () => {
    const cookies = new Cookies(null, { path: "/" });
    const data = cookies.get("vascontact");
    if (data) return true;
    else return false;
  };

  if (authUserData()) {
    return <Outlet />;
  } else {
    return <Navigate to={"/login"} />;
  }
};

export default PrivateRoute;
