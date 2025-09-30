import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import Master from './component/Master.jsx'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Master />
    <ToastContainer position="top-center" autoClose={2000} />
  </BrowserRouter>
)
