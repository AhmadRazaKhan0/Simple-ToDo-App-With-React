import { FaPlus } from "react-icons/fa";

const TodoForm = ({
  task,
  setTask,
  addTask
}) => {
  return (
    <form onSubmit={addTask}>
      <input
        type="text"
        placeholder="Add New Task..."
        value={task}
        onChange={(e) =>
          setTask(e.target.value)
        }
      />

      <button type="submit">
        <FaPlus />
      </button>
    </form>
  );
};

export default TodoForm;