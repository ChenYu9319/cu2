import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import JsxComponent from './component-lesson/JsxComponent.jsx'
import UsingReactComponent from './component-lesson/UsingReactComponent.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UsingReactComponent />
    <UsingReactComponent />
  </StrictMode>,
)
