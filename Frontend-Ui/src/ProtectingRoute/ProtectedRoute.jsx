import React, { useEffect, useState } from "react";
import { auth } from "../config/config";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubcribe = auth.onAuthStateChanged((currentuser) => {
      setUser(currentuser);
      setLoading(false);
    });
    return () => unsubcribe();
  }, []);

  if (loading) {
    return <p>Loading....</p>;
  }

  if (!user) {
    return <Navigate to="/" />;
  }

  return children;
  //   return (
  //     <div>

  //     </div>
  //   )
};

export default ProtectedRoute;
