import React from "react";
import { Navigate } from "react-router-dom";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";

import { useEffect, useState } from "react";

function PrivateRoute({ children }) {
  const [user, setUser] = useState(undefined); // undefined = loading

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  if (user === undefined) {
    // still checking auth state
    return <div style={{ textAlign: "center", marginTop: "100px" }}>Checking authentication...</div>;
  }

  if (!user) {
    // not logged in
    return <Navigate to="/login" replace />;
  }

  // logged in → show dashboard content
  return children;
}

export default PrivateRoute;


