import Faq from "./Faq";
import Feature from "./Feature";
import Footer from "./Footer";
import Metafeat from "./Metafeat";
import Plans from "./Plans";
import Query from "./Query";
import Testimonials from "./Testimonials";
import Trustedcomp from "./Trustedcomp";
import Video from "./Video";

const Body = () => {
    return (
        <>
        <div className="min-h-screen flex  flex-col items-center justify-center text-white px-4 text-center bg-black mt-10">
            <div className="mb-4 bg-[#1a1a1a] rounded-full px-4 py-2 text-sm font-medium flex items-center gap-2">
                <span className="text-yellow-400">🏆</span>
                <span className="max-sm:text-xs">Best Digital Marketing & IT Company</span>
                <span className="text-green-400 max-sm:text-xs">-- Awarded by BEA</span>
                <span className="text-orange-500"> ⚡ </span>

            </div>
            <div className="text-4xl md:text-5xl font-semibold flex items-center justify-center gap-2 mb-4 max-sm:text-2xl">
                <span> 🚀0% Markup on WhatsApp Business API</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 max-sm:text-2xl">Sell&nbsp;3X&nbsp;via&nbsp;WhatsApp 
                <span className="inline-block ml-2">✨</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-8">"WhatsApp Ads, Broadcasting, Automatics, Payments in One platform&nbsp;powered&nbsp;by&nbsp;AI&nbsp;✨"</p>
            <a href ="#whatsapp">
                <button className="bg-green-500 hover:bg-green-600 hover:scale-105 hover:cursor-pointer text-white text-lg font-semibold px-6 py-3 max-sm:px-2 max-sm:py-2 rounded-full transition flex items-center gap-2">Connect on WhatsApp</button>
            </a>

        </div>

        <Video/>
        <Feature/>
        <Trustedcomp/>
        <Metafeat/>
        <Testimonials/>
        <Plans/>
        <Faq/>
        <Query/>
        <Footer/>
  </>
    );
};
export default Body;