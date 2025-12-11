import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.css';

function App() {
  const [title, setTitle] = useState("")
const [type, setType] = useState(0)

  return (
    <>
        <form>
            <div className="form-group">
                <label htmlFor="inputTitle">Tytuł filmu</label>
                <input onChange={(e)=>{
                    setTitle(e.target.value)
                }} type="email" className="form-control" id="inputTitle" />
            </div>
            <div className="form-group">
                <label htmlFor="Rodzaj">Rodzaj</label>
                <select value={type} className="form-control" id="Rodzaj" onChange={(e)=>{
                    setType(e.target.value)
                }}>
                    <option></option>
                    <option value={1}>Komedia</option>
                    <option value={2}>Obyczajowy</option>
                    <option value={3}>Sensacyjny</option>
                    <option value={4}>Horror</option>
                </select>
            </div>
            <button type="button" className="btn btn-primary"
                    onClick={()=>{
                        console.log(`tytul: ${title}; rodzaj: ${type}`)
                    }}
            >Dodaj</button>
        </form>
    </>
  )
}

export default App
