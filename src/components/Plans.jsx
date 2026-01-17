import React, { useState } from "react";
const Plans = () => {
    const [basicAnnual, setBasicAnnual] = useState(false);
  const [proAnnual, setProAnnual] = useState(false);
    return (
        <>
        <div id="Plans">
        <div className="bg-black text-white py-12 px-4 sm:px-6 lg:px-16 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">🚀 0% Markup on WhatsApp Businesss API = More Savings for You! 🚀</h2>
            <p className="text-base sm:text-lg text-gray-300">Business Owners, this is BIG!</p>
        </div>
        <div className="bg-black text-white py-12 px-4 sm:px-8 lg:px-16">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-10">
                <div className="h-full bg-black flex items-center justify-center border border-gray-700 rounded-md">
                    <div className="rounded-lg p-6 shadow-md text-center max-w-sm w-full">
                        <h3 className="text-4xl font-bold text-white mb-4">Basics</h3>
                        <div className="flex justify-center items-center mb-4 space-x-3">
                            <span className="text-white">Monthly</span>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input className="sr-only" type="checkbox" checked={basicAnnual} onChange={() => setBasicAnnual(!basicAnnual)}/>
                                <div className="w-12 h-6 flex items-center bg-transparent border border-white rounded-full px-1 trasition-all duration-300">
                                    <div className="w-4 h-4 bg-white rounded-full shadow-md transform duration-300"></div>
                                </div>
                            </label>
                            <span className="text-gray-400">Annualy</span>
                        </div>
                        <div className="mb-2">
                            {basicAnnual ? ( 
                                <>
                                <p className="text-2xl text-gray-400 line-through">Rs36,487</p>
                                <p className="text-4xl font-bold text-white">Rs33,999</p>

                            </>
                            ) : (
                                <>
                               <p className="text-2xl text-gray-400 line-through">Rs3,999</p>
                            <p className="text-4xl font-bold text-white">Rs2,999</p>
                                </>
                            )}
                       
                        </div>
                        <p className="text-sm text-gray-400 mb-1">+ GST</p>
                        <a href="#bill">
                            <button className="bg-green-500 text-black hover:cursor-pointer hover:scale-105 px-6 py-2 rounded-lg font-semibold w-full hover:bg-green-400 transition"> 🛍️ Buy Now ({basicAnnual ? "40% Off" :"30% Off"})</button>
                        </a>
                        <div className="mt-6 bg-gradient-to-r from-green-700 to-green-800 text-white text-left rounded-lg px-4 py-3">
                            <span className="inline-block bg-yellow-400 text-black text-xs font-semibold px-2 py-1 rounded mb-2">Flow  Bilder</span>
                            <p className="text-sm leading-snug">
                                5 Chatbot Flows:
                                <br></br>
                                <span className="font-semibold">Rs2,999/month</span>
                                (Charged Separately)
                            </p>
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-2xl sm:text-3xl font-bold">Pro Plan + Flows + Ad Credits(All Features)</h2>
                    <p className="text-gray-400 text-sm">Everything you need to Scale on WhatsApp - Speed onboarding in 10 minutes ⚡
                        <br></br>
                        India Conversation Pricing: Marketing: 0% markup on META Pricing,
                        <a href="#whatsApp" target="_blank" rel="noopener noreferrer">
                            <button className="text-md bg-green-500 hover:cursor-pointer hover:scale-105 text-white px-2 rounded-md mt-1">Click Here</button>
                        </a>
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <ul className="spacce-y-3 text-sm text-gray-300">
                            <li className="flex items-start space-x-2"> ✅ Unlimited Free Service Conversations</li>
                            <li className="flex items-start space-x-2">✅ Unlimited Template Approvals</li>
                            <li className="flex items-start space-x-2">✅ Broadcasting & Retargeting</li>
                            <li className="flex items-start space-x-2">✅ Unlimited Agents & User Access</li>
                            <li className="flex items-start space-x-2">✅ Template Message & Chat APIs</li>
                            <li className="flex items-start space-x-2">✅ Broadcast Speed: 12000 Messages in 10 minutes</li>
                            <li className="flex items-start space-x-2">✅ 20 Custom Attributes & 100 Tags</li>
                            <li className="flex items-start space-x-2">✅ Campaign Scheduler PRO</li>
                            <li className="flex items-start space-x-2">✅ Smart Agent Routing PRO</li>
                            <li className="flex items-start space-x-2">✅ Agent Transfer & Monitoring</li>
                            <li className="flex items-start space-x-2">✅ Click to WhatsApp Ads Manager</li>
                            <li className="flex items-start space-x-2">✅ Campaign Click Tracking PRO</li>
                        </ul>
                    </div>
                </div>
                <div className="h-full bg-black flex items-center justify-center border border-gray-700 rounded-md">
                   <div className="rounded-lg p-6 shadow-md text-center max-w-sm w-full">
                    <h3 className="text-4xl font-bold text-white mb-4">Pro</h3>
                    <div className="flex justify-center items-center mb-4 space-x-3">
                        <span className="text-white">Monthly</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input className="sr-only" type="checkbox" checked={proAnnual} onChange={() => setProAnnual(!proAnnual)}/>
                            <div className="w-12 h-6 flex items-center bg-transparent border border-white rounded-full px-1 transition-all duration-300">
                             <div className="w-4 h-4 bg-white rounded-full shadow-md transform duration-300"></div>   
                            </div>
                        </label>
                        <span className="text-gray-400">Annually</span>
                    </div>
                    <div className="mb-2">
                        {proAnnual ? (
                            <>
                        <p className="text-2xl text-gray-400 line-through">Rs68,988</p>
                        <p className="text-4xl font-bold text-white">Rs62,500</p>
                            </>
                        ) : (
                            <>
                        <p className="text-2xl text-gray-400 line-through">Rs7,499</p>
                        <p className="text-4xl font-bold text-white">Rs5,499</p>
                            </>
                        )}
     
                    </div>
                    <p className="text-sm text-gray-400 mb-1">+ GST</p>
                    <a href="#buy">
                        <button className="bg-green-500 text-black hover:cursor-pointer hover:scale-105 px-6 py-2 rounded-lg font-semibold w-full hover:bg-green-400 transition"> 🛍️ Buy Now ({proAnnual ? "45% Off" : "35% Off"})</button>
                    </a>
                    <div className="mt-6 bg-gradient-to-r from-green-700 to-green-800 text-white text-left rounded-lg px-4 py-3">
                      <span className="inline-block bg-yellow-400 text-black text-xs font-semibold px-2 py-1 rounded mb-2">Flow Builder</span>  
                      <p className="text-sm leading-snug">
                        5 Chatbot Flows:
                        <br></br>
                        <span className="font-semibold">Rs2,999/month</span>
                        (Charged Separately)
                      </p>
                    </div>
                    </div> 
                </div>
            </div>
        </div>
        </div>

        <div className="bg-black text-white py-12 px-4">
            <div className="max-w-7xl mx-auto text-center">
                <div className="mb-6">
                    <span className="inline-block bg-green-200 text-green-800 text-sm font-medium px-6 py-2 rounded-full">Get Offer - Upto 40% Off</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-2">
                    Go Live in 10 Minutes
                    <span className="text-orange-500">⚡</span>
                </h2>
                <p className="text-gray-300 mb-10 text-base sm:text-lg">Speed Onboarding & Effective Customer Support included in all Offer</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-6 px-4 sm:px-10 lg:px-20">
                    <div className="flex items-start text-sm sm:text-base text-white" ><p className="text-left">✅ Free WhatsApp Business API (Website Needed)</p></div>
                    <div className="flex items-start text-sm sm:text-base text-white" ><p className="text-left">✅ Free Blue Tick Application (PR and News Link should be provided by CX)</p></div>
                    <div className="flex items-start text-sm sm:text-base text-white" ><p className="text-left">✅ 7-day Money back Guarantee</p></div>
                    <div className="flex items-start text-sm sm:text-base text-white" ><p className="text-left">✅ Free Onboarding Call</p></div>
                    <div className="flex items-start text-sm sm:text-base text-white" ><p className="text-left">✅ Live Chat, Email & Call Support</p></div>
                    <div className="flex items-start text-sm sm:text-base text-white" ><p className="text-left">✅ FBM Verification Assistance</p></div>
                </div>
            </div>
        </div>
        </>
    );
};
export default Plans;