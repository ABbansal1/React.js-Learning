import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import AuthContexts from './Context/AuthContexts.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <AuthContexts>
      
        <App />
       
      </AuthContexts>
  </StrictMode>,
)
