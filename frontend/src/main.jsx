import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { clearData } from './services/api'
import './index.css'

// Clear all students, predictions and history on every page load/refresh
// so the dashboard always starts empty. If the backend is unreachable we
// still render the app.
clearData()
  .catch(() => {})
  .finally(() => {
    ReactDOM.createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    )
  })
