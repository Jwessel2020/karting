import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import '@/styles/ie-theme.css'
import '@/styles/global.css'

if (import.meta.env.DEV) {
  import('react-devtools-core')
    .then(({ connectToDevTools }) => {
      connectToDevTools({
        host: 'localhost',
        port: 8097,
      })
    })
    .catch(() => {
      console.warn('React DevTools not running. Start it with `npm run devtools`.')
    })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
