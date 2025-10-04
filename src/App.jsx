import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Product from './pages/Product'
import Contact from './pages/Contact'
import AppLayouts from './components/layouts/AppLayouts'
import Cart from './pages/Cart'
import ProductDetail from './pages/ProductDetail'
import Error from './pages/Error'
import CategoryPage from './pages/CategoryPage'


const App = () => {
  const router = createBrowserRouter ([
    {path:'/',
      element:<AppLayouts/>,
      children:[
        {path:'/', element:<Home/>},
        {path:"/category/:categoryId", element:<CategoryPage />} ,
        {path:'/about', element:<About/>},
        {path:'/product', element:<Product/>},
        {path:'/product/:productId', element:<ProductDetail/>},
        {path:'/contact', element:<Contact/>},
        {path:'/cart', element:<Cart/>},
        {path:'*', element:<Error/>}
        
      ]

    }
  ])
  return <RouterProvider router={router}/>
}

export default App
