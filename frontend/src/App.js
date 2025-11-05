import './App.css'

import {BrowserRouter as Router, Route, Routes} from "react-router-dom";
import {UserProvider} from "./hooks/UserContext";
import Home from "./features/home/Home";
import Login from "./features/login/Login";

function App() {
  return (
      <UserProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/login" element={<Login/>}/>
          </Routes>
        </Router>
      </UserProvider>
  );
}

export default App;