import './App.css'

import {BrowserRouter as Router, Route, Routes} from "react-router-dom";
import {UserProvider} from "./context/UserContext";
import Home from "./features/home/Home";
import Login from "./features/login/Login";
import Register from "./features/register/Register"
import Products from './features/products/Products';
import ProductDetail from './features/productDetail/ProductDetail';
import {NotificationProvider} from "./context/NotificationsContext";
import {CartProvider} from "./context/CartContext";
import SelectAddress from './features/selectAddress/SelectAddress';

function App() {
  return (
      <UserProvider>
        <NotificationProvider>
          <CartProvider>
            <Router>
              <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/login" element={<Login/>}/>
                <Route path="/register" element={<Register/>}/>
                <Route path="/productos" element={<Products/>}/>
                <Route path="/productos/:id" element={<ProductDetail/>}/>
                <Route path="/checkout/direcciones" element={<SelectAddress/>}/>
              </Routes>
            </Router>
          </CartProvider>
        </NotificationProvider>
      </UserProvider>
  );
}

export default App;