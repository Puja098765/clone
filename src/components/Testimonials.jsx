const Testimonials =() =>{
    return (
        <div id="Testimonials">
            <div className="bg-black text-white py-12 px-4 sm:px-6 lg:px-16">
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-10 text-center">What our Customer say about us</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="bg-black border-t border-gray-800 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                        <div className="text-green-500 text-lg mb-2">⭐⭐⭐⭐⭐⭐</div>
                        <h3 className="text-xl font-semibold mb-2">Exceptional Service and Support</h3>
                        <p className="text-sm text-gray-300 mb-4">
                        I’m really happy with the service from MSG24x7. They helped me set up the WhatsApp Business API quickly and made sure everything was working perfectly. Their support was great, and the pricing is very reasonable. Special thanks to Jabir for this.
                        </p>
                        <p className="text-sm text-gray-400">Vansh Shrivastava</p>
                    </div>

                    <div className="bg-black border-t border-gray-800 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                        <div className="text-green-500 text-lg mb-2">⭐⭐⭐⭐⭐⭐</div>
                        <h3 className="text-xl font-semibold mb-2">Professional Team</h3>
                        <p className="text-sm text-gray-300 mb-4">
                      Very professional team specialy Mr. Jabir Azad. They are helping with WA API on very reasonable fees, They are cooperative, informative and suportive since i came to this company. I am happy to deal with you guys. All the best.
                        </p>
                        <p className="text-sm text-gray-400">Prachi Choudhary</p>
                    </div>
                    
                        <div className="bg-black border-t border-gray-800 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                        <div className="text-green-500 text-lg mb-2">⭐⭐⭐⭐⭐⭐</div>
                        <h3 className="text-xl font-semibold mb-2">Best WhatsApp Official Platform</h3>
                        <p className="text-sm text-gray-300 mb-4">
                      I’m really happy with Msg24x7’s WhatsApp API and its functionality. The support from Rashid Ahmed has been excellent throughout the process. Highly recommend!
                        </p>
                        <p className="text-sm text-gray-400">Arnab Godino</p>
                    </div>
                </div>
            </div>

        </div>
    );
};
export default Testimonials;