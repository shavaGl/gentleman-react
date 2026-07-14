import { useCallback, useEffect, useState } from 'react'
import './App.css'


function App() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const consoleLoader = (loadingValue: boolean) => {
    setLoading(loadingValue)
    console.info(loading)
  }

  const fetchData = useCallback(
    async () => {
      consoleLoader(true)
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts')
        if (!response.ok) {
          throw new Error(`Error al obtener los datos`)
        }
        const jsonData = await response.json()

        setData(jsonData)
      } catch (err) {
        setError(err as string)
      } finally {
        consoleLoader(false)
      }
    },
    [consoleLoader]


  )

  // comunicaciones con un endpoint - entidad externa al componente
  // operaciones asyn
  // parametros de entrada

  // syn con entidades externas---
  useEffect(() => {
    fetchData()
  }, [])

  if (loading) {
    return <div>Cargando...</div>

  }
  if (error) {
    return <div>UPS! hay un error: {error}</div>
  }
  return (
    <div>{JSON.stringify(data)}</div>
  )

}

export default App
