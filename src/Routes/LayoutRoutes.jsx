import React from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Main from '../Components/Main'
import Table from '../Components/Table'
function LayoutRoutes() {
  return (
    <>

    <BrowserRouter>
    <Routes>
        <Route path="/" element={<Main/>}/>
        <Route path="/list" element={<Table/>}/>
    </Routes>
    
    </BrowserRouter>
      
    </>
  )
}

export default LayoutRoutes
