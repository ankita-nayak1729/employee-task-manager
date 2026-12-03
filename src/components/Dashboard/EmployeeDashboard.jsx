import Header from '../other/Header'
import TaskListNumbers from '../TaskList/TaskListNumbers'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = () => {
  return (
    <div className="h-screen w-full bg-gray-900 p-10">
      <Header />
      <TaskListNumbers />
      <TaskList />
    </div>
  )
}

export default EmployeeDashboard