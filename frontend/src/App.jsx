import React from 'react'
import SignIn from './Pages/SignIn'
import SignUp from './Pages/SignUp'
import { Route, Routes } from 'react-router-dom'
// import HomePage from './Pages/HomePage'

const App = () => {
  return (
    <Routes>
      <Route path='/signup' element={<SignUp/>} />
      <Route path='/signin' element={<SignIn/>}/>
      {/* <Route path='/' element={<HomePage />} /> */}

    </Routes>
  )
}

export default App