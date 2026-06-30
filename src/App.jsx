import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Home from './Pages/Home'
import Blogs from './Pages/Blogs'
import Bookmarks from './Pages/Bookmarks'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Home></Home>
    <Blogs></Blogs>
    <Bookmarks></Bookmarks>
      

      
    </>
  )
}

export default App
