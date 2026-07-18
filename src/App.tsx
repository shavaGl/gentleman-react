import './App.css'
import { Button, ColorRed } from './Components'

function App() {

  const handleCilck = () => {
    console.log("uy me clickio todo")
  }


  return (
    <>
      <ColorRed><Button parentMethod={handleCilck}>Mi boton rojo</Button></ColorRed>
      <Button parentMethod={handleCilck}>Mi boton normal</Button>
    </>
  )
}

export default App
