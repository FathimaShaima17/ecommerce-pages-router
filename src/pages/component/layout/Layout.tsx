import Navbar from "../nav/Navbar"
import Footer from "../footer/Footer";
import { CartProvider } from "@/context/cartContext";
import ClientNavbarWrapper from "@/pages/clientwrapper/ClientNavWrapper";


export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <CartProvider>
          <ClientNavbarWrapper/> 
          {children}
          <Footer />
        </CartProvider>
    </div>
  );
}
