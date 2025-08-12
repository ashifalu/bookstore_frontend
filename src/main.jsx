import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ContextShare from './context/ContextShare.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <GoogleOAuthProvider clientId='816872699911-ee470ej32eqbh0fpvt5ua24dd3c90ul8.apps.googleusercontent.com'>
      <ContextShare>
        <App />
      </ContextShare>
    </GoogleOAuthProvider>
    
    </BrowserRouter>
    
  </StrictMode>,
)
