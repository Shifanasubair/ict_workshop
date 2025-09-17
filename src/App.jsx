import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Login'
import Signup from './components/Signup'
import Navbar from './components/Navbar'
import { Route, Routes, StaticRouter } from 'react-router-dom'
import Table1 from './components/Table1'
import StateBasics from './components/StateBasics'
import Counter from './components/Counter'
import Buttons from './components/Buttons'
import Product from './components/Product'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Routes>
        <Route path='/login' element={<Login/>} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/table' element={<Table1 />} />
        <Route path='/basics' element={<StateBasics />} />
        <Route path='/count' element={<Counter />} />
        <Route path='/btns' element={<Buttons />} />
        <Route path='/products' element={<Product />} />
     </Routes>
    </>
  )
}

export default App
