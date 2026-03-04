
import { BrowserRouter, Route } from 'react-router'
import './App.css'
import { Routes } from 'react-router'
import Product from './components/Product'
import ProductDeatail from './components/ProductDeatail'

function App() {


  return (
    <>
 
     <Routes>
      <Route path='/' element ={<Product />}/>
      <Route path='/product/:id' element = {<ProductDeatail />}/>
     </Routes>
  
    </>
  )
}

export default App
