import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from "./App"
import MyProvider from "./context/MyContext.tsx";



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MyProvider>
      <App />
    </MyProvider>
  </StrictMode>
)
