import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

import './styles/xp.css'
import './styles/tokens.css'
import './styles/layout.css'
import './styles/window.css'
import './styles/views.css'
import './styles/doc.css'
import './styles/taskbar.css'
import './styles/startmenu.css'
import './styles/boot.css'
import './styles/responsive.css'
import './styles/retro.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
