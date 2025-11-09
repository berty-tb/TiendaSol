import './App.css'

import {BrowserRouter as Router, Route, Routes} from "react-router-dom";
import {UserProvider} from "./hooks/UserContext";
import Home from "./features/home/Home";
import Login from "./features/login/Login";
import Register from "./features/register/Register"
import Products from './features/products/Products';
import {NotificationProvider} from "./hooks/NotificationsContext";
import Checkout from './features/checkout/Checkout';
import {CartProvider} from "./hooks/CartContext";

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
                <Route path="/checkout" element={<Checkout/>}Route/>
              </Routes>
            </Router>
          </CartProvider>
        </NotificationProvider>
      </UserProvider>
  );
}

export default App;