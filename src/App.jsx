import { useContext, useState } from 'react'
import Login from './components/Auth/Login'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {
  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('loggedInUser'))
    } catch {
      return null
    }
  })
  const [userData] = useContext(AuthContext)

  const saveSession = (newSession) => {
    localStorage.setItem('loggedInUser', JSON.stringify(newSession))
    setSession(newSession)
  }

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser')
    setSession(null)
  }

  const handleLogin = (email, password) => {
    if (!userData) return

    const admin = userData.admin.find(
      (a) => a.email === email && a.password === password
    )
    if (admin) {
      saveSession({ role: 'admin' })
      return
    }

    const employee = userData.employees.find(
      (e) => e.email === email && e.password === password
    )
    if (employee) {
      saveSession({ role: 'employee', id: employee.id })
      return
    }

    alert('Invalid credentials')
  }

  const employee =
    session?.role === 'employee' && userData
      ? userData.employees.find((e) => e.id === session.id)
      : null

  return (
    <>
      {!session && <Login handleLogin={handleLogin} />}
      {session?.role === 'admin' && <AdminDashboard onLogout={handleLogout} />}
      {session?.role === 'employee' && employee && (
        <EmployeeDashboard data={employee} onLogout={handleLogout} />
      )}
    </>
  )
}

export default App