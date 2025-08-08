import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/app.scss';
import { createContext } from 'react';

export const server = 'https://todoapp-backend-tyic.onrender.com/api/v1';

export const context = createContext({isAuthenticated : false});

const AppWrapper = ()=>{

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState({})

  return (
    <context.Provider
      value={{
        isAuthenticated,
        setIsAuthenticated,
        loading, setLoading,
        user, setUser
      }}
    >
      <App />
    </context.Provider>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppWrapper />
  </StrictMode>,
)
