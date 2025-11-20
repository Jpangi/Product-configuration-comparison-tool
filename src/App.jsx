// Home Page

import { useState } from 'react'
import ProductGrid from './components/Products/ProductGrid'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Choose your new MacBook Air.</h1>
    <ProductGrid/>
    </>
  )
}

export default App
