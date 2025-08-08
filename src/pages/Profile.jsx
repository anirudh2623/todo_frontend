import React, { useContext } from 'react';
import { context, server } from '../main';
import Loader from '../components/Loader';
import { Link, Navigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const Profile = () => {
  const {
    isAuthenticated,
    setIsAuthenticated,
    loading,
    user,
    setUser
  } = useContext(context);

  const logoutHandler = async () => {
    const confirm = window.confirm("Are you sure you want to log out?");
    if (!confirm) return;

    try {
      await axios.get(`${server}/users/logout`, { withCredentials: true });
      toast.success("Logged out successfully");
      setIsAuthenticated(false);
      setUser({});
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  if (loading) return <Loader />;
  if (!isAuthenticated) return <Navigate to="/login" />;

  return (
    <div className="container">
      <div className="profile">
        <h1>{user?.name }</h1>
        <p>{user?.email }</p>

        <button onClick={logoutHandler} className="btn">Logout</button>
      </div>

      
    </div>
  );
};

export default Profile;
