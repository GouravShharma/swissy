import React from 'react'
import SignIn from './Pages/SignIn'
import SignUp from './Pages/SignUp'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <Routes>
      <Route path='/signup' element={<SignUp/>} />
      <Route path='/signin' element={<SignIn/>}/>

    </Routes>
  )
}

export default App