import {
  FaTrash,
  FaCheck
} from "react-icons/fa";

const TodoCard = ({
  todo,
  toggleComplete,
  deleteTask
}) => {
  return (
    <div
      className={`todoCard ${
        todo.completed
          ? "completed"
          : ""
      }`}
    >
      <div className="content">
        <h3>{todo.text}</h3>
        <p>{todo.createdAt}</p>
      </div>

      <div className="actions">
        <button
          className="completeBtn"
          onClick={() =>
            toggleComplete(todo.id)
          }
        >
          <FaCheck />
        </button>

        <button
          className="deleteBtn"
          onClick={() =>
            deleteTask(todo.id)
          }
        >
          <FaTrash />
        </button>
      </div>
    </div>
  );
};

export default TodoCard;