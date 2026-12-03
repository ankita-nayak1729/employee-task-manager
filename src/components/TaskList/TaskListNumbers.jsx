const cards = [
  { count: 0, label: 'New Task', color: 'bg-blue-400' },
  { count: 3, label: 'Completed', color: 'bg-green-400' },
  { count: 2, label: 'Accepted', color: 'bg-yellow-400' },
  { count: 1, label: 'Failed', color: 'bg-red-400' },
]

const TaskListNumbers = () => {
  return (
    <div className="mt-10 flex justify-between gap-5">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`w-[45%] rounded-xl px-9 py-6 ${card.color}`}
        >
          <h2 className="text-3xl font-bold">{card.count}</h2>
          <h3 className="mt-0.5 text-xl font-medium">{card.label}</h3>
        </div>
      ))}
    </div>
  )
}

export default TaskListNumbers