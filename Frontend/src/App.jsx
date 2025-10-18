import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HE from '../components/HE.jsx'
import SecurityGuardDashboard from '../components/SecurityGuardDashboard.jsx'
import SecurityManagerDashboard from '../components/SecurityManagerDashboard.jsx'
import ProcessAdminDashboard from '../components/ProcessAdminDashboard.jsx'
import Login from '../components/Login.jsx'


function App() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const role = localStorage.getItem('vms_role')
    const name = localStorage.getItem('vms_name')
    if (role) setUser({ role, name })
  }, [])

  const handleLogin = ({ role, name }) => {
    setUser({ role, name })
  }

  const handleLogout = () => {
    localStorage.removeItem('vms_role')
    localStorage.removeItem('vms_name')
    setUser(null)
  }

  return (
    <>
      {!user ? (
        <Login onLogin={handleLogin} />
      ) : (
        <div>
          <div className="w-full flex justify-end p-3">
            <button onClick={handleLogout} className="text-sm px-3 py-1 rounded-lg border hover:bg-gray-50">Logout</button>
          </div>
          {user.role === 'he' && <HE />}
          {user.role === 'security_guard' && <SecurityGuardDashboard />}
          {user.role === 'security_manager' && <SecurityManagerDashboard />}
          {user.role === 'process_admin' && <ProcessAdminDashboard />}
        </div>
      )}
    </>
  )
}

export default App
