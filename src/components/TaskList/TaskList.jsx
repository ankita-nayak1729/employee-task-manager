const getColor = (task) => {
  if (task.completed) return 'bg-green-400'
  if (task.failed) return 'bg-red-400'
  if (task.active) return 'bg-yellow-400'
  return 'bg-blue-400'
}

const TaskList = ({ tasks }) => {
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
          className={`h-full w-[300px] shrink-0 rounded-xl p-5 ${getColor(task)}`}
        >
          <div className="flex items-center justify-between">
            <h3 className="rounded bg-red-600 px-3 py-1 text-sm text-white">
              {task.category}
            </h3>
            <h4 className="text-sm">{task.date}</h4>
          </div>
          <h2 className="mt-5 text-2xl font-semibold">{task.title}</h2>
          <p className="mt-2 text-sm">{task.description}</p>
        </div>
      ))}
    </div>
  )
}

export default TaskList