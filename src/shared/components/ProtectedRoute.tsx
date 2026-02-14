import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const isAuthenticated = localStorage.getItem("auth");

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;

// import { useState } from "react";
// import { Navigate, Outlet, useAsyncError } from "react-router-dom";

// const ProtectedRoute = () => {
//   const [user, setUser] = useState(false);
//   const [loading, setLoading] = useState(true);

//   // Mientras valida sesión
//   if (loading) {
//     return <div>Cargando...</div>;
//   }

//   // No logueado
//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }

//   // Sí logueado
//   return <Outlet />;
// };

// export default ProtectedRoute;
