import Header from '../other/Header'
import TaskListNumbers from '../TaskList/TaskListNumbers'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = ({ data, onLogout }) => {
  return (
    <div className="h-screen w-full bg-gray-900 p-10">
      <Header name={data.firstName} onLogout={onLogout} />
      <TaskListNumbers tasks={data.tasks} />
      <TaskList tasks={data.tasks} employeeId={data.id} />
    </div>
  )
}

export default EmployeeDashboard