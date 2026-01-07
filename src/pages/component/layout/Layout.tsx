import Navbar from "../nav/Navbar"
import Footer from "../footer/Footer";
import { CartProvider } from "@/pages/cartContext";


export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
    <CartProvider>
        <Navbar/>
      <main>{children}</main>
      <Footer/>
    </CartProvider>
    </div>
  );
}
