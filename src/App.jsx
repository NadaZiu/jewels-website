import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {Routes, Route} from "react-router-dom"
import Home from './home'
import Blog from './blog'
import Product from './product'
import Cart from './cart'
import './App.css'
import Nav from './navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Nav/>
     <Routes>
      <Route element={<Home/>} path='/'/>
      <Route element={<Blog/>} path='/blog'/>
      <Route element={<Product/>} path='/products'/>
      <Route element={<Cart/>} path='/cart'/>
     </Routes>
    </>
  )
}

export default App
