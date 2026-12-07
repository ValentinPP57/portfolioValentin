import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import '../App.css'
import PageProjets from './PageProjets.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PageProjets />
  </StrictMode>,
)
