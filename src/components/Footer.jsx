const Footer = () => {
    return (
        <>
        <div className="bg-black text-white px-4 py-8">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-1">7-Day Money back Gurantee</h2>
                <p className="text-gray-400 text-sm md:text-base mb-10">No Questions Asked | Get the offer today and boost your revenues</p>
            </div>
            <a href="#whatsApp">
                <button className="bg-green-500 hover:bg-green-400 hover:cursor-pointer hover:scale-105 text-white font-semibold px-6 py-3 rounded-md flex items-center gap-2 transition mb-8">
                    Get Offer Now
                    <span className="text-lg">➡️</span>
                </button>
            </a>

         </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-orange-950 via-black to-orange-900 text-white z-50 px-4 py-3 shadow-md">
            <div className="max-w-[90%] mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 text-sm sm:text-base">
                  <span className="text-gray-300 text-base sm:text-xl flex items-center gap-1">
                   <span role="img" aria-label="Diya">😊</span> 
                   Big Bumper Offer ends in:
                   </span>
                   <div className="flex gap-1 sm:gap-2 font-semibold text-lg sm:text-2xl">
                    <span>
                        05
                        <span className="text-xs sm:text-sm font-normal ml-1">h</span>

                    </span>
                    :
                    <span >25 
                        <span className="text-xs sm:text-sm font-normal ml-1">m</span>
                        
                    </span>
                    :
                    <span>
                        56
                        <span className="text-xs sm:text-sm font-normal ml-1">s</span>
                    </span>


                   </div>
                </div>
                <a href="#contacctform">
                    <button className="w-full hover:cursor-pointer hover:scale-105 sm:w-auto bg-orange-500 hover:bg-orange-400 text-white px-4 py-2 rounded-md text-sm font-semibold transition">Claim Offer</button>
                </a>
                </div>
        </div>
   </>

    );
};
export default Footer;