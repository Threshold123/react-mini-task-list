// TaskList.jsx
export default function TaskList({ tasks }) {
    if (tasks.length === 0) {
      return <p className="empty">No tasks yet. Add one above 👆</p>;
    }
  
    return (
      <ul className="task-list">
        {tasks.map((task, index) => (
          <li className="task-item" key={index}>
            {task}
          </li>
        ))}
      </ul>
    );
  }