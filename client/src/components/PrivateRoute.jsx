import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import UserContext from "../context/UserContext";

const PrivateRoute = () => {
  //pulls out the signed in user from context
  const { authUser } = useContext(UserContext);

  //shows the protected page if a user is signed in, otherwise sends them to sign in
  return authUser ? <Outlet /> : <Navigate to="/signin" />;
};

export default PrivateRoute;
