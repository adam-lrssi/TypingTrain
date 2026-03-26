import React from 'react'
import { Routes, Route } from 'react-router-dom'

// Pages 
import Home from '../Pages/Home'

function RouterApp() {
  return (
    <Routes>
        <Route path="/" element={<Home />} />
    </Routes>
  )
}

export default RouterApp