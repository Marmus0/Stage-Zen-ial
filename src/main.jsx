import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'         
import Livres from './components/Livres.jsx' // 👈 REGARDE ICI : On a ajouté /components/ pour lui indiquer le bon chemin !
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App /> 
  </React.StrictMode>,
)