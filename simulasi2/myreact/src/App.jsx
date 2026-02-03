import { useState } from 'react'
import { RouterProvider } from 'react-router-dom'
import { router } from './router/routes.jsx'

function App() {
  return (
    <>
      <main className="mt-5">
        <RouterProvider router={router}/>
      </main>
    </>
  )
}

export default App
