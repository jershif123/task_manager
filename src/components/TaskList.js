import { motion, AnimatePresence } from "framer-motion";
import TaskItem from "./TaskItem";

function TaskList({ tasks, deleteTask, toggleComplete }) {
  return (
    <motion.ul layout>
      <AnimatePresence>
        {tasks.map((task, index) => (
          <TaskItem
            key={index}
            task={task}
            index={index}
            deleteTask={deleteTask}
            toggleComplete={toggleComplete}
          />
        ))}
      </AnimatePresence>
    </motion.ul>
  );
}

export default TaskList;
