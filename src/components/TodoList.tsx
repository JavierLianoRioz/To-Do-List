import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import type { Todo } from '../types.ts';
import AddTodoForm from './AddTodoForm';
import TodoItem from './TodoItem';

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    try {
      const storedTodos = localStorage.getItem('todos');
      if (storedTodos) {
        setTodos(JSON.parse(storedTodos));
      }
    } catch (error) {
      console.error('Error parsing todos from localStorage', error);
    }
  }, []);

  useEffect(() => {
    if (isMounted) {
      try {
        localStorage.setItem('todos', JSON.stringify(todos));
      } catch (error) {
        console.error('Error saving todos to localStorage', error);
      }
    }
  }, [todos, isMounted]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text: text
    };
    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md">
      <h1 className="text-2xl font-bold mb-6 text-center text-gray-800 dark:text-gray-100">📝 Mi To-Do List</h1>
      <AddTodoForm addTodo={addTodo} />
      <ul className="space-y-2 mt-4">
        <AnimatePresence>
          {isMounted && todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} deleteTodo={deleteTodo} />
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}