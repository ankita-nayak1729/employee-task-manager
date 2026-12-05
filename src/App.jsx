import { useContext, useState } from 'react'
import Login from './components/Auth/Login'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {
  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [userData] = useContext(AuthContext)

  const handleLogin = (email, password) => {
    if (!userData) return

    const admin = userData.admin.find(
      (a) => a.email === email && a.password === password
    )
    if (admin) {
      setUser('admin')
      return
    }

    const employee = userData.employees.find(
      (e) => e.email === email && e.password === password
    )
    if (employee) {
      setUser('employee')
      setLoggedInUserData(employee)
      return
    }

    alert('Invalid credentials')
  }

  return (
    <>
      {!user && <Login handleLogin={handleLogin} />}
      {user === 'admin' && <AdminDashboard />}
      {user === 'employee' && <EmployeeDashboard data={loggedInUserData} />}
    </>
  )
}

export default App