import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import About from "./Components/About";
import Products from "./Components/Products";
import Contact from "./Components/Contact";
import { SHOP, telLink, waLink } from "./data/shop";

const SECTIONS = ["Home", "About", "Products", "Customers", "Contact"];

const App = () => {
  const go = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-zinc-950 pb-16 md:pb-0">
      <Navbar />

      <section id="home"><Home /></section>
      <section id="about"><About /></section>
      <section id="products"><Products /></section>
      <section id="contact"><Contact /></section>

      <footer className="bg-zinc-900 border-t border-zinc-800 py-10 px-6 text-center">
        <div className="text-white font-black text-xl">
          AJ <span className="text-red-500">TRADERS</span>
        </div>
        <p className="text-zinc-400 text-sm mt-1">Authorised Berger Paints Dealer</p>
        <p className="text-zinc-500 text-xs mt-1">
          {SHOP.address}, {SHOP.state}
        </p>
        <div className="flex flex-wrap justify-center gap-5 text-sm text-zinc-400 my-6">
          {SECTIONS.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={(e) => go(e, l.toLowerCase())} className="hover:text-white py-1">
              {l}
            </a>
          ))}
          <a href={SHOP.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white py-1">
            Instagram
          </a>
        </div>
        <p className="text-zinc-600 text-xs">© {new Date().getFullYear()} AJ Traders · All rights reserved</p>
      </footer>

      {/* Mobile par hamesha dikhne wali Call / WhatsApp / Map bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-[9990] grid grid-cols-3 bg-zinc-950 border-t border-zinc-800">
        <a href={telLink} className="py-3.5 text-center text-sm font-bold text-white bg-red-600">📞 Call</a>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="py-3.5 text-center text-sm font-bold text-white bg-green-600">💬 WhatsApp</a>
        <a href={SHOP.mapLink} target="_blank" rel="noopener noreferrer" className="py-3.5 text-center text-sm font-bold text-white bg-zinc-800">📍 Map</a>
      </div>
    </div>
  );
};

export default App;