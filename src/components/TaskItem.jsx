import React from "react";

function TaskItem({
  taskName,
  deleteTask,
  completedTask,
  deleteCompleteTask,
}) {
  return (
    <li className="task d-flex justify-content-between">
      {taskName}

      <div className="task-buttons">
        {completedTask && (
          <button
            id="edit-btn"
            onClick={() => completedTask(taskName)}
          >
            Complete
          </button>
        )}

        <button
          id="delete-btn"
          onClick={() => {
            if (deleteTask) {
              deleteTask(taskName);
            } else if (deleteCompleteTask) {
              deleteCompleteTask(taskName);
            }
          }}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
