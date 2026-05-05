import { useState } from 'react'

function TodoList() {
  const [text, setText] = useState('')
  const [list, setList] = useState([])
  function add() {
    if (!text.trim()) return
    setList([
      ...list,
      { id: Date.now(), text: text.trim(), done: false }
    ])
    setText('')
  }
  function del(id) {
    setList(list.filter(item => item.id !== id))
  }
  function toggle(id) {
    setList(list.map(item => 
      item.id === id ? { ...item, done: !item.done } : item
    ))
  }

  return (
    <div>
      <h1>待办事项</h1>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="输入待办"
      />
      <button onClick={add}>添加</button>

      <ul>
        {list.map((item) => (
          <li key={item.id} style={{
            textDecoration: item.done ? 'line-through' : 'none',
            display: 'flex',
            gap: 8,
            alignItems: 'center'
          }}>
            <input
              type="checkbox"
              checked={item.done}
              onChange={() => toggle(item.id)}
            />
            {item.text}
            <button onClick={() => del(item.id)}>删除</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TodoList
