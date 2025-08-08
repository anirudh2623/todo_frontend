import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { context, server } from '../main'
import axios from 'axios';
import toast from 'react-hot-toast';

const Header = () => {

  const {isAuthenticated, setIsAuthenticated, loading, setLoading} =  useContext(context);
  // console.log(isAuthenticated);
 
  const logoutHandler = async (e)=>{
         setLoading(true); 
          try {
          const {data} = await axios.get(`${server}/users/logout`, {
            withCredentials : true,
          });
  
          toast.success(data.message);
          setIsAuthenticated(false);
          setLoading(false);
  
        } catch(err){
          toast.error(err.response.data.message)
          setIsAuthenticated(true);
          setLoading(false);
        }
      };

  return (
    <nav className='header'>
        <div>
            <h2>Todo-Work</h2>
        </div>
        <article>
            <Link to='/'>Home</Link>
            <Link to='/profile'>Profile</Link>

            {
              isAuthenticated ? <button 
              className='btn' disabled={loading} onClick={logoutHandler}>Logout</button> :
              <Link to={'/login'}>Login</Link>
            }
            
            
        </article>
    </nav>
  )
}

export default Header
