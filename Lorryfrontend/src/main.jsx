import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { DriverProvider } from "./context/DriverContext";

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <DriverProvider>
    <App />
  </DriverProvider>

  </StrictMode>,
)
