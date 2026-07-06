
import { createRoot } from "react-dom/client"
import './index.css'
import App from './App.jsx'

import { Provider } from 'react-redux'
//import {  } from "./class 2/Redux/Slicer/WishlistSlicer.jsx"
import { wishlistStore } from './class 2/Redux/Store/wishlistStore.js'


createRoot(document.getElementById('root')).render(
  //<StrictMode>
  <Provider store={wishlistStore}>
      <App />
  </Provider>
  
  //</StrictMode>,
)
