import Image from "next/image";
import { FloatingNavDemo } from "./nav";
import Hero from "@/components/ui/Hero";
import Features from "@/components/ui/Features";
import ThreeDCardDemo from "./brands/page";

export default function Home() {
  return (
    <div>
      <FloatingNavDemo/>
      
      <Features></Features>
     
    </div>
  
  );
}
