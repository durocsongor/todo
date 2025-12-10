import { useState, useEffect} from 'react'
//import './App.css'

const STORAGE_KEY = 'todos-app'

function App() {
  // szűrő belső állapota
const [filter, setFilter] = useState('all') // all, active, completed

// todo belső állapota
const [todos, setTodos] = useState(() => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []

  } catch (error) {
    
    console.log(`Hiba a local storage beolvbasasaokr? ${error}`);
    return []
  }
}); 

// input belső állapot
const [input, setInput] = useState('')

// szűrt lista belső állapotról
const filteredTodos = todos.filter((todo) => {
  if (filter === 'active') {
    return !todo.completed
  }
  if (filter === 'completed') {
    return todo.completed
  }
  return true;
})

// A függvény a todo id hoz tartozó todo elem completed értékét változtatja sok sikert átlátni
// const toogleTodo = (id) =>{

//   setTodos((prev) => {

//     prev.map((prevTodo) => {

//       let newTodo;

//       if(prevTodo.id === id) {

//        newTodo.id = prevTodo.id,
//         newTodo.text = prevTodo.text,
//         newTodo.completed = !prevTodo.completed

//       } 
//       else {
//         newTodo = prevTodo;
//       }

//       return newTodo;
//     })
//   })
// } 

//spread operatorral (a ... egy ilyen ciklushoz hasonló cuccli hihi)
const toogleTodo = (id) =>{
  setTodos((prev) => 
    prev.map((prevTodo) => 
      prevTodo.id === id 
      ? { ...prevTodo, completed : !prevTodo.completed}
      : prevTodo
    )
  );
};

// egy todo törlés gombja
const deleteTodo = (id) => {
  setTodos((prev) => prev.filter((prevTodo) => prevTodo.id !== id)) //csak rászűrünk meg nincs torolve

}

// Az összes befejezett todo törlése
const clearCompleted = () =>{
  setTodos((prev) => prev.filter((prevTodo) => !prevTodo.completed))
}

// A hátralévő feladatok száma - a todo állapotától függ
const activeCount = todos.filter((todo) => !todo.completed).length

// új todo hozzáadása
const addTodo = () => {
  const text = input.trim()

  if (!text) {
    return
  }

  const newTodo = {
    id: crypto.randomUUID(),
    text: text,
    completed: false,
    createdAt: Date.now()
  }

  setTodos((todos) => [newTodo, ...todos]) // a lista legelejére tesz a newTodo-t

  //setTodos((todos) => [...todos, newTodo]) // legvégére teszi

  setInput('') // input belső állapot üresre
} 

// a billentyűzet figyelése ha enter akkor meghívjuk az addTodo-t
const handleKeyDown = (e) =>{
  if (e.key === 'Enter') {
    addTodo()
  }
}

// ------- mellékhatások --------
//mentés local storageba
useEffect(() =>{
  try {

    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))

  } catch (error) {
    console.log(`Hiba a local storage irasakoorkrarasd: ${error}`)
  }
}, [todos])


// jsx visszatérés
  return (
    // fő keret
    <div className='app-root'>

      {/* kártya */}
      <div className="todo-card">

        {/* fejléc */}
        <header className='todo-header'>
          <h1>Teendőlista</h1>
          <p className="subtitle">Egyszerű todo app</p>
        </header>

        {/* beviteli mező */}
        <div className="input-row">
          <input type="text" placeholder='Új feladat hozzáadása...' onChange={(event) => setInput(event.target.value)} onKeyDown={handleKeyDown} value={input}/>
          <button type="button" onClick={addTodo}>Hozzáad</button>
        </div>

        {/* ------ ha már van teendő lista ------ */}

        {todos.length > 0 ? (
          <>
          {/* szűrősáv */}
        <div className="toolbar">
          <div className="filter">
            <button type="button" className={filter === 'all' ? 'black' : ''} onClick={() => setFilter('all')}>Mind</button>
            <button type="button" className={filter === 'active' ? 'black' : ''} onClick={() => setFilter('active')}>Aktív</button>
            <button type="button" className={filter === 'completed' ? 'black' : ''} onClick={() => setFilter('completed')}>Kész</button>
          </div>
          <button type="button" className='clear-btn' disabled={todos.length === 0} onClick={clearCompleted}>Kész feladatok törlése</button>
        </div>

        {/* felsorolás lista sok sikert belelátni  */}
        <ul className="todo-list">
          {filteredTodos.map((todo) => {
            return <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            <label className='todo-item'>
              <input type="checkbox" checked={todo.completed} onChange={() => {toogleTodo(todo.id)}}/>
              <span className='todo-text'>{todo.text}</span>
            </label>
            <button type="button" className='delete-btn' onClick={()=> deleteTodo(todo.id)}>X</button>
            </li>
          })}
        </ul>

          {/* footer */}
          <footer>
          <span>{activeCount} feladat van hátra</span>  
          </footer>

          </>
        ) : (
            <>
            {/* ------ ha nincs teendő ------ */}
            <p className='empty-state'>
              Még nincs teendőd. Írj be valamit fent és nyomd meg a <strong>Hozzáad</strong> gombot!
            </p>
            </>
        )}

      </div>
    </div>
  )
}

export { App, } // Ha egy van akkor maradhat a default
