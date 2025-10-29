import { createRoot } from 'react-dom/client'
import './index.css'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import {Provider} from 'react-redux'
import App from './App.jsx'
import ItemList from './components/ItemList.jsx'
import Bag from './components/Bag.jsx'
import store from "./store/Store.js"

const route=createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    children:[
      {
        path:"/",
        element:<ItemList/>
      },
      {
        path:"/bag",
        element:<Bag/>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
     <Provider store={store}>
      <RouterProvider router={route}/>
     </Provider>
)
