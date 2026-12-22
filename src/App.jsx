import NavBar from "./components/NavBar.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="w-screen h-screen flex flex-col bg-[#FFEBBA] px-2 justify-between">
      <NavBar />
      <Footer/>
    </div>
  )
}

export default App;
