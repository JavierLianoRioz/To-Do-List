import { motion } from 'framer-motion';
import type { Todo } from '../types.ts';

interface TodoItemProps {
  todo: Todo;
  deleteTodo: (id: number) => void;
}

export default function TodoItem({ todo, deleteTodo }: TodoItemProps) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
      className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 px-4 py-2 rounded-lg"
    >
      <span>{todo.text}</span>
      <button
        onClick={() => deleteTodo(todo.id)}
        className="text-gray-400 hover:text-red-500 active:scale-90 transition-all transform flex items-center p-2 -m-2 cursor-pointer hover:drop-shadow-[0_0_3px_rgba(239,68,68,0.5)]"
      >
        <span className="material-symbols-outlined">
          close
        </span>
      </button>
    </motion.li>
  );
}