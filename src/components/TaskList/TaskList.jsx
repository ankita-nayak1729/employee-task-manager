const tasks = [
  { title: 'Make a YouTube video', desc: 'Record and edit the project demo.', date: '4 Dec 2026', category: 'Design', color: 'bg-red-400' },
  { title: 'Fix login bug', desc: 'Check why the form does not clear.', date: '5 Dec 2026', category: 'Development', color: 'bg-green-400' },
  { title: 'Update resume', desc: 'Add the task manager project.', date: '6 Dec 2026', category: 'Personal', color: 'bg-blue-400' },
  { title: 'Practice DSA', desc: 'Solve five array problems.', date: '7 Dec 2026', category: 'Study', color: 'bg-yellow-400' },
]

const TaskList = () => {
  return (
    <div
      id="tasklist"
      className="mt-10 flex h-[50%] w-full items-center justify-start gap-5 overflow-x-auto py-1"
    >
      {tasks.map((task) => (
        <div
          key={task.title}
          className={`h-full w-[300px] shrink-0 rounded-xl p-5 ${task.color}`}
        >
          <div className="flex items-center justify-between">
            <h3 className="rounded bg-red-600 px-3 py-1 text-sm text-white">
              {task.category}
            </h3>
            <h4 className="text-sm">{task.date}</h4>
          </div>
          <h2 className="mt-5 text-2xl font-semibold">{task.title}</h2>
          <p className="mt-2 text-sm">{task.desc}</p>
        </div>
      ))}
    </div>
  )
}

export default TaskList