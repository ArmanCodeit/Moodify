import React from 'react'
import { RouterProvider } from 'react-router'
import { router } from './app.routes'
import "./features/shared/styles/global.scss"
import { SongContextProvider } from './features/Home/song.context'

const App = () => {
  return (
    <SongContextProvider>
      <RouterProvider router={router}/>
    </SongContextProvider>
  )
}

export default App
