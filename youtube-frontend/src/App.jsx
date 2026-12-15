import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Register from './pages/Register'
import Login from './pages/Login'
import Home from './pages/Home'

function App() {
  return (
    <Routes>
      {/* pages WITH navbar */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
      </Route>

      {/* pages WITHOUT navbar */}
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}

export default App