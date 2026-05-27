import React from 'react'
import ReactDOM from 'react-dom/client'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle'
import './assets/sass/style.scss'
import App from './App'
import { BrowserRouter } from 'react-router-dom'
import { SideBarProvider } from './context/SideBarContext'




ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter> 

    <SideBarProvider>
      <App />

    </SideBarProvider>
    </BrowserRouter>
  </React.StrictMode>
)
