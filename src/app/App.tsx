import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { Layout } from '../components/layout/Layout'
import { Archive, Current, Deep, Home, NotFound, Vault } from '../features/pages'

const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <p className="page py-10">Something went wrong. Please reload the page.</p>,
    children: [
      { path: '/', element: <Home /> },
      { path: '/archive', element: <Archive /> },
      { path: '/deep', element: <Deep /> },
      { path: '/vault', element: <Vault /> },
      { path: '/current', element: <Current /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export function App() {
  return <RouterProvider router={router} />
}
