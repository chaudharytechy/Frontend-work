import { useState } from 'react'
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
import {BrowserRouter, Routes, Route } from "react-router"
import Dashboard from './components/Dashboard'
import AllData from './components/AllData'
import Linechart from './components/Linechart'
import PieChart from './components/PieChart'
import BarChart from './components/BarChart'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  <Routes>

    {/* <Route path='/' element={<Dashboard/>}/> */}
    <Route path='/' element={<AllData/>}/>
    <Route path='/line' element={<Linechart/>}/> 
    <Route path='/pie' element={<PieChart/>}/>
    <Route path='/bar' element={<BarChart/>}/>
  </Routes>
    </>
  )
}

export default App




