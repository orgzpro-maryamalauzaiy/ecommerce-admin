// import { useState } from 'react'
import { Router, Route, Routes } from 'react-router-dom'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Landing from './pages/Landing'
import ProductList from './pages/products/productList'
import ProductCreate from './pages/products/productCreate'


function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
      <Route path='/' element={<Landing/>}></Route>
      <Route path='/products' element={<ProductList/>}></Route>
      <Route path='/products/new' element={<ProductCreate/>}></Route>
      {/* <Route path='/products/edit' element={<ProductEdit/>}></Route> */}

    </Routes>
    </>
  )
}

export default App
