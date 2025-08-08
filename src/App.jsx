import { Route, BrowserRouter as Router, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Header from "./components/Header"
import Profile from "./pages/Profile"
import Login from "./pages/Login"
import Register from "./pages/Register"
import toast, { Toaster } from "react-hot-toast"
import { useContext, useEffect } from "react"
import axios from "axios"
import { context, server } from "./main"

function App() {

  const { setUser, setIsAuthenticated, setLoading } = useContext(context);

  useEffect(() => {
    setLoading(true);
    axios.get(`${server}/users/me`, {
      withCredentials: true,
      timeout: 10000,
    }).then((res) => {
      setUser(res.data.user);
      setIsAuthenticated(true);
      setLoading(false);
    }).catch((err) => {
      if (err.code === 'ECONNABORTED') {
        toast.error("Server is taking too long to respond. Please try again in a moment.");
      } else if (err.response?.data?.message) {
        toast.error(err.response.data.message);
      } else {
        toast.error("Something went wrong. Please try again.");
      }

      setUser({});
      setIsAuthenticated(false);
      setLoading(false);
    })

  }, [])

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      <Toaster />
    </Router>
  )
}

export default App
