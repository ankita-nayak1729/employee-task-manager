import { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const getColor = (task) => {
  if (task.completed) return 'bg-green-400'
  if (task.failed) return 'bg-red-400'
  if (task.active) return 'bg-yellow-400'
  return 'bg-blue-400'
}

const TaskList = ({ tasks, employeeId }) => {
  const [userData, setUserData] = useContext(AuthContext)

  const updateTask = (index, changes) => {
    const updatedEmployees = userData.employees.map((emp) =>
      emp.id === employeeId
        ? {
            ...emp,
            tasks: emp.tasks.map((t, i) =>
              i === index ? { ...t, ...changes } : t
            ),
          }
        : emp
    )

    setUserData({ ...userData, employees: updatedEmployees })
    localStorage.setItem('employees', JSON.stringify(updatedEmployees))
  }

  const acceptTask = (index) =>
    updateTask(index, { newTask: false, active: true })

  const completeTask = (index) =>
    updateTask(index, { active: false, completed: true })

  const failTask = (index) =>
    updateTask(index, { active: false, failed: true })

  if (tasks.length === 0) {
    return <p className="mt-10 text-lg text-gray-400">No tasks assigned yet.</p>
  }

  return (
    <div
      id="tasklist"
      className="mt-10 flex h-[50%] w-full items-center justify-start gap-5 overflow-x-auto py-1"
    >
      {tasks.map((task, index) => (
        <div
          key={index}
          className={`flex h-full w-[300px] shrink-0 flex-col rounded-xl p-5 ${getColor(task)}`}
        >
          <div className="flex items-center justify-between">
            <h3 className="rounded bg-red-600 px-3 py-1 text-sm text-white">
              {task.category}
            </h3>
            <h4 className="text-sm">{task.date}</h4>
          </div>
          <h2 className="mt-5 text-2xl font-semibold">{task.title}</h2>
          <p className="mt-2 text-sm">{task.description}</p>

          <div className="mt-auto flex gap-2 pt-4">
            {task.newTask && (
              <button
                onClick={() => acceptTask(index)}
                className="w-full rounded bg-blue-600 px-2 py-1 text-sm text-white hover:bg-blue-700"
              >
                Accept Task
              </button>
            )}
            {task.active && (
              <>
                <button
                  onClick={() => completeTask(index)}
                  className="w-1/2 rounded bg-green-600 px-2 py-1 text-sm text-white hover:bg-green-700"
                >
                  Mark as Completed
                </button>
                <button
                  onClick={() => failTask(index)}
                  className="w-1/2 rounded bg-red-600 px-2 py-1 text-sm text-white hover:bg-red-700"
                >
                  Mark as Failed
                </button>
              </>
            )}
            {task.completed && (
              <button
                disabled
                className="w-full rounded bg-green-700 px-2 py-1 text-sm text-white"
              >
                Completed
              </button>
            )}
            {task.failed && (
              <button
                disabled
                className="w-full rounded bg-red-700 px-2 py-1 text-sm text-white"
              >
                Failed
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default TaskList