import React, { useEffect, useState } from 'react'
import { auth } from '../config/config';
import { Navigate } from 'react-router-dom';

const PublicRoute = ({children}) => {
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
    
      if (user) {
        return <Navigate to="/home" />;
      }
    
      return children;
}

export default PublicRoute
