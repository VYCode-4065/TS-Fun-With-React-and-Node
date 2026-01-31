import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import ItemContextStore from './store/itemContext.tsx'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ItemContextStore>
    <App />
    </ItemContextStore>
  </StrictMode>,
)
