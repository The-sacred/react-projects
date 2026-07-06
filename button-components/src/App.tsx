import {useState} from 'react'
import Button from './Button'
import './css/App.css'
import {FaCheck} from 'react-icons/fa'

function App() {
  const [loading, setLoading] = useState(false)

  const handleClick = ()=>{
    setLoading(true)
    setTimeout(()=>{
      setLoading(false)
      alert("Loading Completed")
    },2000)
  }
  return (
    <> 
      <h1>Reusable button components</h1>     
      <Button label="Primary Button" onClick={handleClick} variant="primary" size='small' isLoading={loading}/>
      <Button label="Secondary Button" variant="secondary"  size='medium' icon={<FaCheck/>}/>
      <Button label="Disabled Button" disabled={true} size='large'/>
    </>
  )
}

export default App
