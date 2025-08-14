import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import GalleryPage from './Pages/GalleryPage'
import NavMenu from './components/NavMenu'
import { BrowserRouter as Router,Route,Routes} from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      


      <Router>
        <NavMenu />
        <div style={{padding: '20px'}}></div>
        <Routes>
          <Route path="/" element={<h1>Home Page</h1>} />
          <Route path="/gallery" element={<h1>GalleryPage</h1>} />
          <Route path="/users" element={<h1>Users Page</h1>} />

        </Routes>
        
      </Router>
      <GalleryPage/>
    </>
  )
}

export default App
