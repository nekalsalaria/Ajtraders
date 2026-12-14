import "./premium.css";
import { LangProvider } from "./i18n/LangContext";
import { EnquiryProvider } from "./context/EnquiryContext";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Products from "./components/Products";
import Tools from "./components/Tools";
import Customer from "./components/Customer";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import EnquiryDrawer from "./components/EnquiryDrawer";
import MobileBar from "./components/MobileBar";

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