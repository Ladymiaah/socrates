import Image from "next/image";

export default function Features() {
  return (
    <section className="bg-[#ebe7e2] pt-8">  
            <Image 
            src="/icon.png" 
           alt="icon image" 
           width={60} 
           height={50}  
           className="mx-auto pb-5" />

      <h1 className="text-center text-3xl sm:text-5xl ">How Socrates Empowers <br/>
      Your Document Analysis</h1> 

      <div className="flex justify-between flex-col sm:flex-row p-8 gap-8 sm:gap-0 mt-5">
            <div className="flex items-start space-x-2  ">
                <Image 
            src="/icon1.png" 
           alt="icon image" 
           width={40} 
           height={40}  
           className="" />
           <span>
            <h1 className="font-bold">Upload your Document</h1>
           <p className="font-semibold text-[#423f39]">Supports for PDFs, DOCXs, EPUB, <br/>text files and more</p>
           </span>
           
            </div>

            <div className="flex items-start space-x-2 ">
                <Image 
            src="/icon2.png" 
           alt="icon image" 
           width={50} 
           height={50}  
           className="" />
           <span>
            <h1 className="font-bold ">Get Answers</h1>
           <p className="font-semibold text-[#423f39]">Ask questions and instantly get complete <br/>answers using state-of-the-art AI. </p>
           </span>
           
            </div>

           <div className="flex items-start space-x-2">
                <Image 
            src="/icon3.png" 
           alt="icon image" 
           width={40} 
           height={40}  
           className="" />
           <span>
            <h1 className="font-bold ">Sources Included</h1>
           <p className="font-semibold text-[#423f39]">Every responce includes citation from  <br/>the documents.</p>
           </span>
           
            </div>
        </div>
        
        <div className="bg-[#f0efeb] pt-5 sm:pt-15">
            <h1 className="text-2xl sm:text-5xl text-center">Socrates Main Features</h1>
            
                <Image 
            src="/image2.png" 
           alt="feature image" 
           width={1000} 
           height={200}  
           className="mx-auto mt-10" />
           <Image 
            src="/image3.png" 
           alt="feature image" 
           width={1000} 
           height={200}  
           className="mx-auto" />
            </div>
                {/* last sestion */}

<div className="bg-[#f0efeb]  pt-5 sm:pt-15">
                      <h1 className="text-center text-3xl sm:text-4xl ">Other Helpful Option</h1> 

      <div className="flex justify-between flex-col sm:flex-row p-8 gap-8 sm:gap-0 mt-5">
            <div className="flex items-start space-x-2  ">
                <Image 
            src="/icon4.png" 
           alt="icon image" 
           width={40} 
           height={40}  
           className="" />
           <span>
            <h1 className="font-bold">Ask Questions of Multiple <br/>Document at the Time</h1>
           <p className="text-sm  text-[#423f39]">Select any set of document to  <br/>ask questions</p>
           </span>
           
            </div>

            <div className="flex items-start space-x-2 ">
                <Image 
            src="/icon5.png" 
           alt="icon image" 
           width={50} 
           height={50}  
           className="" />
           <span>
            <h1 className="font-bold ">Search Specific Pages <br/> Within Documents</h1>
           <p className="text-sm  text-[#423f39]">Some documents are LONG tell the <br/>
            AI to look in specific sessions to get <br/> more focused answers. </p>
           </span>
           
            </div>

           <div className="flex items-start space-x-2">
                <Image 
            src="/icon6.png" 
           alt="icon image" 
           width={40} 
           height={40}  
           className="" />
           <span>
            <h1 className="font-bold ">Save Frequently Used Prompts</h1>
           <p className=" text-sm text-[#423f39]">Resuse simple or complex prompts  <br/>with any chat.</p>
           </span>
           
            </div>
            </div>
            </div>
    </section>

    );
}