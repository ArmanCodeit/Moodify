import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { AuthProvider } from "./features/auth/auth.context";
import { SongContextProvider } from './features/Home/song.context.jsx';

createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <SongContextProvider>
      <App />
    </SongContextProvider>
  </AuthProvider>
)
