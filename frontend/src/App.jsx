import React from 'react'
import Button from '@mui/material/Button';
import {Route , Routes} from 'react-router-dom'
import HomePage from './pages/HomePage';
import CreatePage from './pages/createPage';
import Navbar from './components/Navbar';
const App = () => {
 
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePage />} />
      </Routes>
     
    </div>
  )
}

export default App
