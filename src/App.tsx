import './App.css'
import Contador from './pages/contador/Contador'
import Home from './pages/home/Home'
import Login from './pages/login/Login'
import Tarefa from './pages/tarefa/Tarefa'


function App() {
// props sao imutaveis
// do mesmo jeito que cheguei, é o mesmo que vou sair
  return (
    <>
        <Home 
          titulo = "Título da Postagem 01"
          texto = "Texto da Postagem 01"
          batatinha="batatinha "
        />
        <Contador />
        <Tarefa />
        <Login />
        
    </>
  )
}

export default App
