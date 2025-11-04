import './App.css';
import Header from './components/header/Header';
import Footer from "./components/footer2/Footer2";

function App() {
  return (
      <div className="app">
        <Header/>

        <main className="main-content">
          {/* Acá va el contenido principal */}
          <h1>Bienvenido a TiendaSol</h1>
          <p>Explorá nuestros productos más populares.</p>
        </main>

        <Footer/>
      </div>
  )
}

export default App;
