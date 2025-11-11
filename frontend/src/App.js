import "./App.css";

import {BrowserRouter as Router, Route, Routes} from "react-router-dom";
import {UserProvider} from "./context/UserContext";
import Home from "./features/home/Home";
import Login from "./features/login/Login";
import Register from "./features/register/Register";
import Products from "./features/products/Products";
import MisPedidos from "./features/misPedidos/MisPedidos";
import ProductDetail from "./features/productDetail/ProductDetail";
import Vendedor from "./features/vendedor/Vendedor";
import {NotificationProvider} from "./context/NotificationsContext";
import {CartProvider} from "./context/CartContext";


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
                <Route path="/vendedor/:vendedorId" element={<Vendedor/>}/>
                <Route path="/mis-pedidos" element={<MisPedidos/>}/>
              </Routes>
            </Router>
          </CartProvider>
        </NotificationProvider>
      </UserProvider>
  );
}

export default App;
