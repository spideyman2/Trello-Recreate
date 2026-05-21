import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './nav.css'
// import App from './App.jsx'
import NavBar from './NavBar.jsx'
import BodySection from './BodySection.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NavBar />
    <BodySection/>
  </StrictMode>,
)
