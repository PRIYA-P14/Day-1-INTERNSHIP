import TodoItem from "./TodoItem";

function TodoList({ todos, deleteTodo }) {
  return (
    <ul className="todo-list">
      {todos.length === 0 ? (
        <p>No tasks added yet.</p>
      ) : (
        todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} deleteTodo={deleteTodo} />
        ))
      )}
    </ul>
  );
}

export default TodoList;
