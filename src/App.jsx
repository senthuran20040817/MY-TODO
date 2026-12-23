import NavBar from "./components/NavBar.jsx";
import Footer from "./components/Footer.jsx";

import { Routes,Route } from "react-router";
import Home from "./pages/Home.jsx";

function App() {
  return (
    <div className="w-screen h-screen flex flex-col bg-[#FFEBBA] px-2 justify-between">
      <NavBar />
        <Routes>
          <Route path="/" element={ <Home/> } />
        </Routes>
      <Footer/>
    </div>
  )
}

export default App;
