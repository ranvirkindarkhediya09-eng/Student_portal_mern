import React, { useState } from 'react'

const startingTasks = [
  { id: 1, title: 'Read the React notes', done: false },
  { id: 2, title: 'Practise one Express route', done: false },
]

export default function StudyTracker() {
  const [tasks, setTasks] = useState(startingTasks)
  const doneCount = tasks.filter((task) => task.done).length

  function markDone(taskId) {
    setTasks((oldTasks) => oldTasks.map((task) =>
      task.id === taskId ? { ...task, done: !task.done } : task,
    ))
  }

  return (
    <section className="tracker panel">
      <div className="section-heading">
        <div><p className="eyebrow">SMALL DAILY GOALS</p><h2>Study tracker</h2></div>
        <strong>{doneCount}/{tasks.length} done</strong>
      </div>
      {tasks.map((task) => (
        <label className="tracker-row" key={task.id}>
          <input type="checkbox" checked={task.done} onChange={() => markDone(task.id)} />
          <span className={task.done ? 'task-done' : ''}>{task.title}</span>
        </label>
      ))}
    </section>
  )
}
