import "./premium.css";
import { LangProvider } from "./i18n/LangContext";
import { EnquiryProvider } from "./context/EnquiryContext";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import About from "./Components/About";
import Products from "./Components/Products";
import Tools from "./Components/Tools";
import Customer from "./Components/Customer";
import FAQ from "./Components/FAQ";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import EnquiryDrawer from "./Components/EnquiryDrawer";
import MobileBar from "./Components/MobileBar";

export default function App() {
  return (
    <LangProvider>
      <EnquiryProvider>
        <Navbar />
        <main className="bg-zinc-950 text-white pb-20 sm:pb-0">
          <section id="home"><Home /></section>
          <section id="about"><About /></section>
          <section id="products"><Products /></section>
          <section id="tools"><Tools /></section>
          <section id="customers"><Customer /></section>
          <section id="faq"><FAQ /></section>
          <section id="contact"><Contact /></section>
        </main>
        <Footer />
        <EnquiryDrawer />
        <MobileBar />
      </EnquiryProvider>
    </LangProvider>
  );
}