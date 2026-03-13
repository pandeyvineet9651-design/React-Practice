import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Welcome from './components/Welcome.jsx'
import Student from './components/Student.jsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Welcome name="rahul"/>
    <Student name="Vineet"/>
    <Student course="Btech" rollnu ="51"/>
  
  </StrictMode>,
)
