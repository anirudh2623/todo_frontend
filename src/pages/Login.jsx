import React, { useContext, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { context, server } from '../main'
import toast from 'react-hot-toast';
import axios from 'axios';
import { ClipLoader } from 'react-spinners';

const Login = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { isAuthenticated, setIsAuthenticated, loading, setLoading } = useContext(context);

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post(`${server}/users/login`, {
        email, password
      }, {
        headers: {
          'Content-Type': 'application/json',
        },
        withCredentials: true,
      });

      toast.success(data.message);
      setIsAuthenticated(true);
      setLoading(false);

    } catch (err) {
      toast.error(err.response.data.message)
      setIsAuthenticated(false);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loader" style={{ textAlign: "center", marginTop: "1%" }}>
        <ClipLoader color="#4f46e5" size={50} />
        <p>Waking up server, please wait...</p>
      </div>
    );
  }

  if (isAuthenticated) return <Navigate to={'/'} />

  return (
    <div className='login'>
      <section>
        <form onSubmit={submitHandler}>
          <input type="email"
            placeholder='Email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input type="password"
            placeholder='Password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type='submit' disabled={loading}
          >Sign In</button>
          <h4>or</h4>
          <Link to={'/register'}>Sign Up</Link>
        </form>
      </section>
    </div>
  )
}

export default Login
