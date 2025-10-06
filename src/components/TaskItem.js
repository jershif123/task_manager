import { motion } from "framer-motion";

function TaskItem({ task, index, deleteTask, toggleComplete }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      style={{ textDecoration: task.completed ? "line-through" : "none" }}
    >
      <span onClick={() => toggleComplete(index)} style={{ cursor: "pointer" }}>
        {task.text}
      </span>
      <button onClick={() => deleteTask(index)}>❌</button>
    </motion.li>
  );
}

export default TaskItem;
