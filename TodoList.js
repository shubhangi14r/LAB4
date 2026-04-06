import React, { useState } from 'react';

const TodoList = () => {
  // State for the current input text and the array of tasks
  const [task, setTask] = useState('');
  const [items, setItems] = useState([]);

  // Function to add a new task
  const addItem = () => {
    if (task.trim() !== '') {
      // Use spread operator for array immutability
      setItems([...items, task]); 
      setTask(''); // Clear input field after adding
    }
  };

  // Inline CSS for the Todo layout
  const styles = {
    container: { maxWidth: '400px', margin: '40px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', textAlign: 'center', backgroundColor: '#fff' },
    input: { padding: '10px', width: '70%', marginRight: '5px', borderRadius: '4px', border: '1px solid #ccc' },
    button: { padding: '10px', cursor: 'pointer', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' },
    list: { listStyleType: 'none', padding: '0', marginTop: '20px', textAlign: 'left' },
    listItem: { padding: '10px', borderBottom: '1px solid #eee', color: '#333' }
  };

  return (
    <div style={styles.container}>
      <h2>My Tasks</h2>
      <div>
        <input 
          type="text" 
          placeholder="Enter a task..." 
          value={task} 
          onChange={(e) => setTask(e.target.value)} 
          style={styles.input} 
        />
        <button onClick={addItem} style={styles.button}>Add Task</button>
      </div>

      <ul style={styles.list}>
        {/* Dynamic list rendering using map() */}
        {items.map((item, index) => (
          <li key={index} style={styles.listItem}>
            {index + 1}. {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
