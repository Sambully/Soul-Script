import { useState } from 'react'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import { Signup } from './pages/Signup'
import { Signin } from './pages/Signin'
import { Blogs } from './pages/Blogs'
import {Publish} from './pages/Publish'
import { Blog } from './pages/Blog'
function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/blogs' element={<Blogs/>}/>
        <Route path='/publish' element={<Publish/>}/>
        <Route path="/blog/:id" element={<Blog />} />



      </Routes>
    </BrowserRouter>
  )
}

export default App
