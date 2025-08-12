import "./App.css";
import Header from "./header";
import Footer from "./footer";
import HomePage from "./homePage";
import CartPage from "./basket";
import Meenu from "./menu";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/menu" element={<Meenu />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
