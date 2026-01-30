
import './App.css'
import AddTodo from './components/AddTodo'
import Todos from './components/Todos'

function App() {
  
  return (
    <div className = "ml-56 justify-center">
    <h1>Learn Redux Toolkit</h1>
    <AddTodo/>
    <Todos/>
    </div>
  )
}

export default App
