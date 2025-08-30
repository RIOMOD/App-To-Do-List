// Component TodoForm để thêm công việc mới
function TodoForm({ onAddTodo }) {
  const [inputValue, setInputValue] = React.useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAddTodo(inputValue);
      setInputValue('');
    }
  };

  return React.createElement('form', {
    onSubmit: handleSubmit,
    className: 'todo-form'
  }, [
    React.createElement('input', {
      key: 'input',
      type: 'text',
      value: inputValue,
      onChange: (e) => setInputValue(e.target.value),
      placeholder: 'Thêm công việc mới...',
      className: 'todo-input'
    }),
    React.createElement('button', {
      key: 'button',
      type: 'submit',
      className: 'todo-button'
    }, 'Thêm')
  ]);
}

// Component TodoItem để hiển thị từng công việc
function TodoItem({ todo, onToggleComplete, onDeleteTodo, onEditTodo }) {
  const [isEditing, setIsEditing] = React.useState(false);
  const [editValue, setEditValue] = React.useState(todo.text);

  const handleEdit = () => {
    if (editValue.trim()) {
      onEditTodo(todo.id, editValue);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditValue(todo.text);
    setIsEditing(false);
  };

  if (isEditing) {
    return React.createElement('div', {
      className: 'todo-item editing'
    }, [
      React.createElement('input', {
        key: 'edit-input',
        type: 'text',
        value: editValue,
        onChange: (e) => setEditValue(e.target.value),
        className: 'edit-input'
      }),
      React.createElement('button', {
        key: 'save',
        onClick: handleEdit,
        className: 'save-button'
      }, 'Lưu'),
      React.createElement('button', {
        key: 'cancel',
        onClick: handleCancel,
        className: 'cancel-button'
      }, 'Hủy')
    ]);
  }

  return React.createElement('div', {
    className: `todo-item ${todo.completed ? 'completed' : ''}`
  }, [
    React.createElement('input', {
      key: 'checkbox',
      type: 'checkbox',
      checked: todo.completed,
      onChange: () => onToggleComplete(todo.id),
      className: 'todo-checkbox'
    }),
    React.createElement('span', {
      key: 'text',
      className: 'todo-text'
    }, todo.text),
    React.createElement('div', {
      key: 'actions',
      className: 'todo-actions'
    }, [
      React.createElement('button', {
        key: 'edit',
        onClick: () => setIsEditing(true),
        className: 'edit-button'
      }, 'Sửa'),
      React.createElement('button', {
        key: 'delete',
        onClick: () => onDeleteTodo(todo.id),
        className: 'delete-button'
      }, 'Xóa')
    ])
  ]);
}

// Component TodoList để hiển thị danh sách công việc
function TodoList({ todos, onToggleComplete, onDeleteTodo, onEditTodo }) {
  if (todos.length === 0) {
    return React.createElement('div', {
      className: 'empty-state'
    }, React.createElement('p', null, 'Chưa có công việc nào. Hãy thêm công việc đầu tiên!'));
  }

  return React.createElement('div', {
    className: 'todo-list'
  }, todos.map(todo =>
    React.createElement(TodoItem, {
      key: todo.id,
      todo: todo,
      onToggleComplete: onToggleComplete,
      onDeleteTodo: onDeleteTodo,
      onEditTodo: onEditTodo
    })
  ));
}

// Component App chính
function App() {
  // State để quản lý danh sách công việc
  const [todos, setTodos] = React.useState([
    { id: 1, text: "Học React cơ bản", completed: false },
    { id: 2, text: "Làm bài tập To-Do List", completed: true },
    { id: 3, text: "Ôn tập JavaScript", completed: false }
  ]);

  // Hàm thêm công việc mới
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  // Hàm toggle trạng thái hoàn thành
  const toggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // Hàm xóa công việc
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Hàm sửa công việc
  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  // Tính số công việc đã hoàn thành
  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  return React.createElement('div', {
    className: 'app'
  }, [
    React.createElement('header', {
      key: 'header',
      className: 'app-header'
    }, [
      React.createElement('h1', {
        key: 'title'
      }, '📝 To-Do List'),
      React.createElement('p', {
        key: 'stats',
        className: 'todo-stats'
      }, `${completedCount}/${totalCount} công việc đã hoàn thành`)
    ]),
    React.createElement('main', {
      key: 'main',
      className: 'app-main'
    }, [
      React.createElement(TodoForm, {
        key: 'form',
        onAddTodo: addTodo
      }),
      React.createElement(TodoList, {
        key: 'list',
        todos: todos,
        onToggleComplete: toggleComplete,
        onDeleteTodo: deleteTodo,
        onEditTodo: editTodo
      })
    ])
  ]);
}

// Render ứng dụng
ReactDOM.render(React.createElement(App), document.getElementById('root'));