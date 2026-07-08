import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import About from './Components/About.jsx'
import Contact from './Components/Contact.jsx'
import Error from './Components/Error.jsx'

const appRouter = createBrowserRouter([{
  path: '/',
  element: <App />,
  errorElement: <Error />
},
{
  path: '/about',
  element: <About />
},
{
  path: '/contact',
  element: <Contact />
}
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={appRouter} />
  </StrictMode>,
)
