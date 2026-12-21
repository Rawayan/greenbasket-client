import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../../contexts/AuthContext";

const getDashboardPath = (role) => {
  switch (role) {
    case "admin":
      return "/admin";

    case "manager":
      return "/manager";

    case "customer":
      return "/account";

    default:
      return "/";
  }
};

const GuestRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7faf5]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-green-200 border-t-green-700" />
      </div>
    );
  }

  if (user) {
    return (
      <Navigate
        to={getDashboardPath(user.role)}
        replace
      />
    );
  }

  return <Outlet />;
};

export default GuestRoute;
