import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import '@/index.css'
import { prefetchPages } from '@/lib/prefetch'

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)


prefetchPages()
