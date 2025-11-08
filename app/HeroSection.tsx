import { Apple, ChevronDown, Globe, LucideApple } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="mt-5 sm:mt-10 px-8 pt-8 text-center">
        <h1 className="text-2xl sm:text-6xl font-semibold ">
            Unlock Comprehensive <br/> 
            Answers from Any Document
        </h1>   
        <p className="text-[#211f1d]  mt-2 sm:mt-4">
            The most advanced tool for deep document analysis, Socrates ensures <br className="hidden sm:block"/>
            full accurate answersfrom your PDFs, DOCXs, and more.
        </p> 
        <div className="mt-5 flex justify-center gap-3">
            <button className="flex items-center space-x-2 border border-[#53514d] text-[#53514d] px-4 py-3 rounded-full ">
                <Globe size={24} className="hidden sm:block"/>
                <span className="text-sm">Web Version</span>
            </button>
             <button className="flex items-center space-x-2 bg-[#232325] text-[#d3d3d3] px-4 py-3 rounded-full ">
               <Image 
                   src="/Apple.png" 
                  alt="logo image" 
                  width={20} 
                  height={20} 
                  className="hidden sm:block" />
                <span className="text-sm">Download for Mac (M-Chip) </span>
            </button>
        </div>
        <span className="flex items-center justify-center mt-4 text-sm font-bold text-[#53514d] space-x-1 cursor-pointer">
            <h1 className="">Other download options</h1>
            <ChevronDown/>
        </span>
                {/* Hero img */}
        <Image 
            src="/Hero img.png" 
           alt="Hero image" 
           width={1500} 
           height={200}  
           className="mx-auto" />

           {/* second section */}

           <div className="mt-5 sm:mt-20">          
            <p className="text-[#f78706]">Get Started Quickly</p>       
            <p className="text-2xl sm:text-5xl mt-2">Watch our tutorial video <br/>
            and start mastering Socrates <br/>
            features in minutes</p>
            <Image 
            src="/img1.png" 
           alt="video image" 
           width={1500} 
           height={200}  
           className="mx-auto mt-5" />
           </div>

           {/* third section */}

           
    </section>
  );
}