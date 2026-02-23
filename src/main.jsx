import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ClassComponent from './ClassComponent.jsx'
import ErrorBoundary from './ErrorBoundary.jsx'

createRoot(document.getElementById('root')).render(
  <>
  <App/>
  <ErrorBoundary>
    <App />
  </ErrorBoundary>

  

    <App/>
   {/* <ClassComponent/>*/}
 </>,
 
)
