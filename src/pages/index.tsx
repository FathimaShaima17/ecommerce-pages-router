import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Banner from '@/pages/component/banner/Banner';
import HomeCards from "./component/home/Home";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
   <div className="bg-zinc-50 font-sans items-center justify-center pt-3">
    <Banner/>
    <HomeCards/>
   </div>
  );
}
