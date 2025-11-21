import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// CSS
import './index.css'
import 'tailwindcss'

// React Router Dom
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

// User Panel Components
import Home from './Components/UserPanel/Home'
import Products from './Components/UserPanel/Products'
import ViewProduct from './Components/UserPanel/ViewProduct'
import ContactUs from './Components/UserPanel/ContactUs'
import WhishList from './Components/UserPanel/WhishList'
import Cart from './Components/UserPanel/Cart'

// Admin Panel Components
import AdminDashBoard from './Components/AdminPanel/AdminDashBoard'

// Manage User
import HandleUser from './Components/AdminPanel/ManageUser/HandleUser'
import UpdateUser from './Components/AdminPanel/ManageUser/UpdateUser'

// Manage Product
import HandleProduct from './Components/AdminPanel/ManageProduct/HandleProduct'
import UpdateProduct from './Components/AdminPanel/ManageProduct/UpdateProduct'

// Manage Cart
import HandleCart from './Components/AdminPanel/ManageCart/HandleCart'
import UpdateCart from './Components/AdminPanel/ManageCart/UpdateCart'


// Manage Order
import HandleOrder from './Components/AdminPanel/ManageOrder/HandleOrder'
import UpdateOrder from './Components/AdminPanel/ManageOrder/UpdateOrder'

// Manage WhishList
import HandleWhishlist from './Components/AdminPanel/ManageWhishList/HandleWhishlist'
import UpdateWhishList from './Components/AdminPanel/ManageWhishList/UpdateWhishlist'

// Manage Contactus
import HandleContactus from './Components/AdminPanel/ManageContactus/HandleContactus'
import UpdateContactus from './Components/AdminPanel/ManageContactus/UpdateContactus'

// Manage Category
import HandleCategory from './Components/AdminPanel/Manage Category/HandleCategory'
import UpdateCategory from './Components/AdminPanel/Manage Category/UpdateCategory'



// Page Not Found Components
import PageNotFound from './Components/PageNotFound'




createRoot(document.getElementById('root')).render(
  <StrictMode>

      <Router>
        <Routes>
          {/* UserPanel */}
          <Route path='/' element={<Home/>}></Route>
          <Route path='/Products' element={<Products/>}></Route>
          <Route path='/Cart' element={<Cart/>}></Route>
          <Route path='/Products/ViewProduct/:id' element={<ViewProduct/>}></Route>
          <Route path='/ContactUs' element={<ContactUs/>}></Route>
          <Route path='/WhishList' element={<WhishList/>}></Route>

          {/* Admin Panel */}
          <Route path='/AdminDashBoard' element={<AdminDashBoard/>}></Route>
          
          <Route path='/AdminDashBoard/HandleUser' element={<HandleUser/>}></Route>
          <Route path='/AdminDashBoard/UpdateUser/:id' element={<UpdateUser/>}></Route>
          
          <Route path='/AdminDashBoard/HandleProduct' element={<HandleProduct/>}></Route>
          <Route path='/AdminDashBoard/UpdateProduct/:id' element={<UpdateProduct/>}></Route>
          
          <Route path='/AdminDashBoard/HandleCart' element={<HandleCart/>}></Route>
          <Route path='/AdminDashBoard/UpdateCart/:id' element={<UpdateCart/>}></Route>
          
          <Route path='/AdminDashBoard/HandleOrder' element={<HandleOrder/>}></Route>
          <Route path='/AdminDashBoard/UpdateOrder/:id' element={<UpdateOrder/>}></Route>
          
          <Route path='/AdminDashBoard/HandleContactus' element={<HandleContactus/>}></Route>
          <Route path='/AdminDashBoard/UpdateContactus/:id' element={<UpdateContactus/>}></Route>
          
          <Route path='/AdminDashBoard/HandleWhishList' element={<HandleWhishlist/>}></Route>
          <Route path='/AdminDashBoard/UpdateWhishList/:id' element={<UpdateWhishList/>}></Route>
          
          <Route path='/AdminDashBoard/HandleCategory' element={<HandleCategory/>}></Route>
          <Route path='/AdminDashBoard/UpdateCategory/:id' element={<UpdateCategory/>}></Route>
          
          {/* Page Not Found */}
          <Route path='*' element={<PageNotFound/>}></Route>
        </Routes>
      </Router>

  </StrictMode>,
)
