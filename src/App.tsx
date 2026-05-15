import Navbar from "./components/navbar/Navbar";
import Home from "./pages/home/Home";
import Footer from "./components/footer/Footer";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-emerald-50">
      <Navbar />
      <div className="grow">
        <Home />
      </div>
      <Footer />
    </div>
  );
}

export default App;