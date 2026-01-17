import { useState } from "react";

const Head = () => {
    const [open, setOpen] = useState(false);
    return (
       <>
      <div className=" fixed top-0 left-0 w-full flex items-center  px-6 py-3 bg-black text-white z-50 ">
          <div className="flex items-center space-x-4">
            <img className="h-10 w-30 max-sm:h-6 max-sm:w-20" src="https://offers.msg24x7.com/assets/newlogo-CmQLvVUp.png" alt="logo"/>
           <div className="border-1 border-gray-600 h-5"></div>
           <div className="flex items-center text-green-500 space-x-1">
            <img className="h-6 max-sm:h-4" src="https://offers.msg24x7.com/assets/whatsapp-C4xxYP4a.png" alt="whatsapp"/>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-6 ml-auto">
          <a href="#Plans"className="hover:underline">View Offer Plans</a>
          <a href="#Testimonials"className="hover:underline">Testimonials</a>
          <a href="#Offer">
            <button className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-md transition">
                <span>Get Offer Now ➡️</span>
            </button>
          </a>
          </div>
        
         <button
          className="md:hidden ml-auto"
          onClick={() => setOpen(!open)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
         
         
        </div>
         {open && (
        <div className="fixed top-14 left-0 w-full bg-black text-white md:hidden px-6 py-4  flex flex-col space-y-4 z-40">
          <a href="#Plans" className="text-left">View Offer Plans</a>
          <a href="#Testimonials" className="text-left">Testimonials</a>
          <a href="#Offer">
            <button className=" flex justify-center items-center bg-green-500 hover:bg-green-600 py-2 rounded-md font-semibold">
              Get Offer Now ➡️
            </button>
          </a>
        </div>
      )}
      </>  
    );
};
export default Head;