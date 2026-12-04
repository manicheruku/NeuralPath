import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { MotionConfig } from 'motion/react'
import './styles/index.css'
import { App } from './App'
import { applySettings, useSettings } from './store/settings'

applySettings()

function Root() {
  const { motion } = useSettings()
  return (
    <MotionConfig reducedMotion={motion === 'reduce' ? 'always' : motion === 'full' ? 'never' : 'user'}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MotionConfig>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
